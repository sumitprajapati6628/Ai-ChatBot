import { PDFExtract } from "pdf.js-extract";

export async function extractPDF(path) {
  try {
    const pdfExtract = new PDFExtract();
    const data = await pdfExtract.extract(path);

    let text = "";

    data.pages.forEach((page) => {
      page.content.forEach((item) => {
        if (item.str) text += item.str + " ";
      });
      text += "\n\n";
    });

    return text.trim();
  } catch (err) {
    console.error("PDF Extract Error:", err);
    return "";
  }
}
