import { users, clients, invoices, lineItems, type User, type InsertUser, type Client, type InsertClient, type Invoice, type InsertInvoice, type LineItem, type InsertLineItem } from "@shared/schema";
import { db } from "./db";
import { eq, desc, and, sql } from "drizzle-orm";

export interface IStorage {
  // Users
  getUser(id: string): Promise<User | undefined>;
  getUserByEmail(email: string): Promise<User | undefined>;
  createUser(user: InsertUser): Promise<User>;

  // Clients
  getClientsByUserId(userId: string): Promise<Client[]>;
  getClient(id: string): Promise<Client | undefined>;
  createClient(client: InsertClient): Promise<Client>;
  updateClient(id: string, client: Partial<InsertClient>): Promise<Client>;
  deleteClient(id: string): Promise<void>;

  // Invoices
  getInvoicesByUserId(userId: string): Promise<(Invoice & { client: Client; lineItems: LineItem[] })[]>;
  getInvoice(id: string): Promise<(Invoice & { client: Client; lineItems: LineItem[] }) | undefined>;
  createInvoice(invoice: InsertInvoice): Promise<Invoice>;
  updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice>;
  deleteInvoice(id: string): Promise<void>;

  // Line Items
  createLineItem(lineItem: InsertLineItem): Promise<LineItem>;
  updateLineItem(id: string, lineItem: Partial<InsertLineItem>): Promise<LineItem>;
  deleteLineItem(id: string): Promise<void>;
  getLineItemsByInvoiceId(invoiceId: string): Promise<LineItem[]>;

  // Dashboard Stats
  getDashboardStats(userId: string): Promise<{
    totalRevenue: string;
    pendingInvoices: number;
    paidThisMonth: string;
    overdueCount: number;
  }>;
}

export class DatabaseStorage implements IStorage {
  async getUser(id: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.id, id));
    return user || undefined;
  }

  async getUserByEmail(email: string): Promise<User | undefined> {
    const [user] = await db.select().from(users).where(eq(users.email, email));
    return user || undefined;
  }

  async createUser(insertUser: InsertUser): Promise<User> {
    const [user] = await db
      .insert(users)
      .values(insertUser)
      .returning();
    return user;
  }

  async getClientsByUserId(userId: string): Promise<Client[]> {
    return await db.select().from(clients).where(eq(clients.userId, userId)).orderBy(desc(clients.createdAt));
  }

  async getClient(id: string): Promise<Client | undefined> {
    const [client] = await db.select().from(clients).where(eq(clients.id, id));
    return client || undefined;
  }

  async createClient(client: InsertClient): Promise<Client> {
    const [newClient] = await db
      .insert(clients)
      .values(client)
      .returning();
    return newClient;
  }

  async updateClient(id: string, client: Partial<InsertClient>): Promise<Client> {
    const [updatedClient] = await db
      .update(clients)
      .set(client)
      .where(eq(clients.id, id))
      .returning();
    return updatedClient;
  }

  async deleteClient(id: string): Promise<void> {
    await db.delete(clients).where(eq(clients.id, id));
  }

  async getInvoicesByUserId(userId: string): Promise<(Invoice & { client: Client; lineItems: LineItem[] })[]> {
    const result = await db
      .select()
      .from(invoices)
      .leftJoin(clients, eq(invoices.clientId, clients.id))
      .where(eq(invoices.userId, userId))
      .orderBy(desc(invoices.createdAt));

    const invoicesWithDetails = await Promise.all(
      result.map(async (row) => {
        const invoice = row.invoices;
        const client = row.clients!;
        const lineItems = await this.getLineItemsByInvoiceId(invoice.id);
        return { ...invoice, client, lineItems };
      })
    );

    return invoicesWithDetails;
  }

  async getInvoice(id: string): Promise<(Invoice & { client: Client; lineItems: LineItem[] }) | undefined> {
    const [result] = await db
      .select()
      .from(invoices)
      .leftJoin(clients, eq(invoices.clientId, clients.id))
      .where(eq(invoices.id, id));

    if (!result) return undefined;

    const invoice = result.invoices;
    const client = result.clients!;
    const lineItems = await this.getLineItemsByInvoiceId(invoice.id);

    return { ...invoice, client, lineItems };
  }

  async createInvoice(invoice: InsertInvoice): Promise<Invoice> {
    const [newInvoice] = await db
      .insert(invoices)
      .values(invoice)
      .returning();
    return newInvoice;
  }

  async updateInvoice(id: string, invoice: Partial<InsertInvoice>): Promise<Invoice> {
    const [updatedInvoice] = await db
      .update(invoices)
      .set({ ...invoice, updatedAt: sql`now()` })
      .where(eq(invoices.id, id))
      .returning();
    return updatedInvoice;
  }

  async deleteInvoice(id: string): Promise<void> {
    await db.delete(invoices).where(eq(invoices.id, id));
  }

  async createLineItem(lineItem: InsertLineItem): Promise<LineItem> {
    const [newLineItem] = await db
      .insert(lineItems)
      .values(lineItem)
      .returning();
    return newLineItem;
  }

  async updateLineItem(id: string, lineItem: Partial<InsertLineItem>): Promise<LineItem> {
    const [updatedLineItem] = await db
      .update(lineItems)
      .set(lineItem)
      .where(eq(lineItems.id, id))
      .returning();
    return updatedLineItem;
  }

  async deleteLineItem(id: string): Promise<void> {
    await db.delete(lineItems).where(eq(lineItems.id, id));
  }

  async getLineItemsByInvoiceId(invoiceId: string): Promise<LineItem[]> {
    return await db.select().from(lineItems).where(eq(lineItems.invoiceId, invoiceId));
  }

  async getDashboardStats(userId: string): Promise<{
    totalRevenue: string;
    pendingInvoices: number;
    paidThisMonth: string;
    overdueCount: number;
  }> {
    const userInvoices = await db.select().from(invoices).where(eq(invoices.userId, userId));
    
    const totalRevenue = userInvoices
      .filter(invoice => invoice.status === 'paid')
      .reduce((sum, invoice) => sum + parseFloat(invoice.total), 0);

    const pendingInvoices = userInvoices.filter(invoice => invoice.status === 'sent').length;

    const currentMonth = new Date().getMonth();
    const currentYear = new Date().getFullYear();
    const paidThisMonth = userInvoices
      .filter(invoice => {
        const invoiceDate = new Date(invoice.date);
        return invoice.status === 'paid' && 
               invoiceDate.getMonth() === currentMonth && 
               invoiceDate.getFullYear() === currentYear;
      })
      .reduce((sum, invoice) => sum + parseFloat(invoice.total), 0);

    const now = new Date();
    const overdueCount = userInvoices.filter(invoice => {
      return invoice.status !== 'paid' && new Date(invoice.dueDate) < now;
    }).length;

    return {
      totalRevenue: totalRevenue.toFixed(2),
      pendingInvoices,
      paidThisMonth: paidThisMonth.toFixed(2),
      overdueCount,
    };
  }
}

export const storage = new DatabaseStorage();
