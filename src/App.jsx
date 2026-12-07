import { useCallback, useState } from "react";
import html2canvas from "html2canvas";
import { jsPDF } from "jspdf";
import Header from "./components/Header";
import Hero from "./components/Hero";
import CityTeam from "./components/CityTeam";
import Services from "./components/Services";
import Relationship from "./components/Relationship";
import DeliveryLab from "./components/DeliveryLab";
import Journey from "./components/Journey";
import Contact from "./components/Contact";
import VisitDialog from "./components/VisitDialog";

/** Each .sheet is one A4 page. */
export default function App() {
  const [visitOpen, setVisitOpen] = useState(false);
  const openVisit = useCallback(() => setVisitOpen(true), []);
  const closeVisit = useCallback(() => setVisitOpen(false), []);
  const [pdfBusy, setPdfBusy] = useState(false);

  const downloadPdf = useCallback(async () => {
    setPdfBusy(true);
    try {
      const pdf = new jsPDF({ unit: "mm", format: "a4", orientation: "portrait" });
      const sheets = document.querySelectorAll(".sheet");
      for (let i = 0; i < sheets.length; i++) {
        const canvas = await html2canvas(sheets[i], {
          scale: 2,
          backgroundColor: "#ffffff",
          useCORS: true,
        });
        if (i > 0) pdf.addPage();
        pdf.addImage(canvas.toDataURL("image/jpeg", 0.95), "JPEG", 0, 0, 210, 297);
      }
      pdf.save("Kamdhenu-Service-Promise.pdf");
    } finally {
      setPdfBusy(false);
    }
  }, []);

  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <button
        className="pdf-button"
        type="button"
        onClick={downloadPdf}
        disabled={pdfBusy}
      >
        {pdfBusy ? "Preparing PDF…" : "Download PDF"}
      </button>
      <main id="main">
        <div className="sheet">
          <Header page={1} />
          <Hero />
          <CityTeam />
          <Services />
        </div>
        <div className="sheet compact">
          <Header page={2} />
          <Relationship />
          <DeliveryLab />
          <Journey />
          <Contact />
        </div>
      </main>
      <VisitDialog open={visitOpen} onClose={closeVisit} />
    </>
  );
}
