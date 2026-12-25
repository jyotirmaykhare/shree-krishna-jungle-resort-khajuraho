import { RESORT } from "../data/resort";

export interface QuotationInput {
  name: string;
  phone: string;
  email: string;
  eventType: string;
  eventDate: string;
  guests: number;
  roomsNeeded: number;
  decorPackage: string;
  cateringPackage: string;
  notes: string;
}

export async function generateEventQuotationPDF(data: QuotationInput) {
  const { jsPDF } = await import("jspdf");
  const doc = new jsPDF({ unit: "pt", format: "a4" });
  const margin = 48;
  const width = doc.internal.pageSize.getWidth();

  // Header band
  doc.setFillColor(9, 19, 28);
  doc.rect(0, 0, width, 118, "F");

  doc.setTextColor(212, 154, 69);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(10);
  doc.text("KHAJURAHO · MADHYA PRADESH", margin, 42);

  doc.setTextColor(247, 243, 236);
  doc.setFont("times", "normal");
  doc.setFontSize(26);
  doc.text(RESORT.name, margin, 74);

  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.setTextColor(210, 204, 194);
  doc.text("Event & Wedding Inquiry Quotation Summary", margin, 96);

  // Meta
  let y = 158;
  doc.setTextColor(15, 29, 36);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(12);
  doc.text("Guest & Event Details", margin, y);

  y += 10;
  doc.setDrawColor(212, 154, 69);
  doc.setLineWidth(1);
  doc.line(margin, y, width - margin, y);

  const rows: [string, string][] = [
    ["Prepared For", data.name || "Guest"],
    ["Phone / WhatsApp", data.phone || "-"],
    ["Email", data.email || "-"],
    ["Event Type", data.eventType],
    ["Preferred Date", data.eventDate || "To be confirmed"],
    ["Estimated Guests", String(data.guests)],
    ["Guestrooms Requested", String(data.roomsNeeded)],
    ["Decoration Package", data.decorPackage],
    ["Catering Package", data.cateringPackage],
  ];

  y += 26;
  doc.setFontSize(10.5);
  rows.forEach(([label, value]) => {
    doc.setFont("helvetica", "bold");
    doc.setTextColor(80, 88, 92);
    doc.text(label, margin, y);

    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 29, 36);
    doc.text(value, margin + 170, y);

    y += 24;
  });

  if (data.notes.trim()) {
    y += 10;
    doc.setFont("helvetica", "bold");
    doc.setTextColor(80, 88, 92);
    doc.text("Additional Notes", margin, y);
    y += 18;
    doc.setFont("helvetica", "normal");
    doc.setTextColor(15, 29, 36);
    const wrapped = doc.splitTextToSize(data.notes.trim(), width - margin * 2);
    doc.text(wrapped, margin, y);
    y += wrapped.length * 15;
  }

  // Disclaimer box
  y += 30;
  doc.setFillColor(247, 243, 236);
  doc.rect(margin, y, width - margin * 2, 74, "F");
  doc.setTextColor(140, 59, 43);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(9.5);
  doc.text("IMPORTANT NOTE", margin + 16, y + 24);

  doc.setFont("helvetica", "normal");
  doc.setTextColor(15, 29, 36);
  doc.setFontSize(9.5);
  doc.text(
    "This is an indicative inquiry summary and not a confirmed invoice or online payment receipt.",
    margin + 16,
    y + 42
  );
  doc.text(
    `Final customized tariff will be shared by our team: ${RESORT.phoneDisplay} | ${RESORT.address}`,
    margin + 16,
    y + 58
  );

  // Footer
  doc.setTextColor(120, 120, 120);
  doc.setFontSize(8.5);
  doc.text(
    `Generated on ${new Date().toLocaleDateString("en-IN")} · ${RESORT.name}, Khajuraho`,
    margin,
    doc.internal.pageSize.getHeight() - 32
  );

  const safeName = (data.name || "guest").toLowerCase().replace(/[^a-z0-9]+/g, "-");
  doc.save(`shri-krishna-quotation-${safeName}.pdf`);
}
