import jsPDF from "jspdf";

interface InvoiceData {
  invoiceNumber: string;
  date: string;
  dueDate: string;
  client: {
    name: string;
    email: string;
    company?: string;
    address?: string;
  };
  lineItems: Array<{
    description: string;
    quantity: string;
    rate: string;
    amount: string;
  }>;
  subtotal: string;
  taxRate: string;
  taxAmount: string;
  total: string;
  notes?: string;
}

export function generateInvoicePDF(invoice: InvoiceData, userInfo: { name: string; company?: string }) {
  const doc = new jsPDF();
  const pageWidth = doc.internal.pageSize.width;
  let yPosition = 30;

  // Header
  doc.setFontSize(24);
  doc.setFont("helvetica", "bold");
  doc.text("INVOICE", pageWidth / 2, yPosition, { align: "center" });
  
  yPosition += 20;

  // Company Info
  doc.setFontSize(12);
  doc.setFont("helvetica", "normal");
  if (userInfo.company) {
    doc.text(userInfo.company, 20, yPosition);
    yPosition += 6;
  }
  doc.text(userInfo.name, 20, yPosition);
  yPosition += 15;

  // Invoice Details
  doc.setFont("helvetica", "bold");
  doc.text("Invoice Number:", 20, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(invoice.invoiceNumber, 70, yPosition);
  
  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Date:", 20, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(new Date(invoice.date).toLocaleDateString(), 70, yPosition);
  
  yPosition += 6;
  doc.setFont("helvetica", "bold");
  doc.text("Due Date:", 20, yPosition);
  doc.setFont("helvetica", "normal");
  doc.text(new Date(invoice.dueDate).toLocaleDateString(), 70, yPosition);

  // Client Info
  yPosition += 15;
  doc.setFont("helvetica", "bold");
  doc.text("Bill To:", 20, yPosition);
  yPosition += 6;
  doc.setFont("helvetica", "normal");
  if (invoice.client.company) {
    doc.text(invoice.client.company, 20, yPosition);
    yPosition += 6;
  }
  doc.text(invoice.client.name, 20, yPosition);
  yPosition += 6;
  doc.text(invoice.client.email, 20, yPosition);
  if (invoice.client.address) {
    yPosition += 6;
    doc.text(invoice.client.address, 20, yPosition);
  }

  // Line Items Table
  yPosition += 20;
  const tableStartY = yPosition;
  
  // Table headers
  doc.setFont("helvetica", "bold");
  doc.text("Description", 20, yPosition);
  doc.text("Qty", 120, yPosition);
  doc.text("Rate", 140, yPosition);
  doc.text("Amount", 170, yPosition);
  
  yPosition += 10;
  doc.line(20, yPosition - 5, pageWidth - 20, yPosition - 5);

  // Table rows
  doc.setFont("helvetica", "normal");
  invoice.lineItems.forEach((item) => {
    doc.text(item.description, 20, yPosition);
    doc.text(item.quantity, 120, yPosition);
    doc.text(`$${item.rate}`, 140, yPosition);
    doc.text(`$${item.amount}`, 170, yPosition);
    yPosition += 8;
  });

  // Totals
  yPosition += 10;
  doc.line(120, yPosition - 5, pageWidth - 20, yPosition - 5);
  
  doc.text("Subtotal:", 120, yPosition);
  doc.text(`$${invoice.subtotal}`, 170, yPosition);
  
  yPosition += 8;
  doc.text(`Tax (${invoice.taxRate}%):`, 120, yPosition);
  doc.text(`$${invoice.taxAmount}`, 170, yPosition);
  
  yPosition += 8;
  doc.setFont("helvetica", "bold");
  doc.text("Total:", 120, yPosition);
  doc.text(`$${invoice.total}`, 170, yPosition);

  // Notes
  if (invoice.notes) {
    yPosition += 20;
    doc.setFont("helvetica", "bold");
    doc.text("Notes:", 20, yPosition);
    yPosition += 6;
    doc.setFont("helvetica", "normal");
    const splitNotes = doc.splitTextToSize(invoice.notes, pageWidth - 40);
    doc.text(splitNotes, 20, yPosition);
  }

  // Save the PDF
  doc.save(`invoice-${invoice.invoiceNumber}.pdf`);
}
