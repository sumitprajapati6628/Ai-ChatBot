import { extractPDFText } from "./utils/pdfParser.js";

const text = await extractPDFText("./sample.pdf");
console.log(text);
