import React, { useRef, useState, useEffect } from "react";
import { Printer, ZoomIn, ZoomOut, FileDown, Sparkles } from "lucide-react";
import ModernTemplate from "./ModernTemplate";
import ExecutiveTemplate from "./ExecutiveTemplate";
import TechTemplate from "./TechTemplate";
import CompactTemplate from "./CompactTemplate";
import { Button } from "../ui/Primitives";

const A4_WIDTH_PX = 794; // ~210mm at 96dpi

export default function ResumePreviewContainer({ data, onOpenAtsModal, onNotify }) {
  const resumeRef = useRef(null);
  const viewportRef = useRef(null);
  const [manualZoom, setManualZoom] = useState(null);
  const [fitZoom, setFitZoom] = useState(85);
  const [isExporting, setIsExporting] = useState(false);

  const templateId = data.design?.templateId || "modern";
  const fontFamily = data.design?.fontFamily || "Inter";
  const zoom = manualZoom ?? fitZoom;

  useEffect(() => {
    const el = viewportRef.current;
    if (!el) return;

    const updateFit = () => {
      const availableWidth = el.clientWidth - 32; // account for padding
      if (availableWidth > 0) {
        const computed = Math.min(100, Math.max(40, Math.floor((availableWidth / A4_WIDTH_PX) * 100)));
        setFitZoom(computed);
      }
    };

    updateFit();
    const observer = new ResizeObserver(updateFit);
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const getFontClass = () => {
    switch (fontFamily) {
      case "Merriweather":
        return "font-serif";
      case "JetBrains Mono":
        return "font-mono";
      default:
        return "font-sans";
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const handleDownloadPDF = async () => {
    if (!resumeRef.current) return;
    try {
      setIsExporting(true);
      const html2pdf = (await import("html2pdf.js")).default;
      const element = resumeRef.current;
      const opt = {
        margin: [10, 10, 10, 10],
        filename: `${(data.personalInfo?.fullName || "Resume").replace(/\s+/g, "_")}_Resume.pdf`,
        image: { type: "jpeg", quality: 0.98 },
        html2canvas: { scale: 2, useCORS: true, letterRendering: true },
        jsPDF: { unit: "mm", format: "a4", orientation: "portrait" },
      };
      await html2pdf().set(opt).from(element).save();
      onNotify?.("PDF exported successfully");
    } catch (err) {
      console.error("PDF generation failed:", err);
      onNotify?.("Opening print dialog as fallback", "error");
      window.print();
    } finally {
      setIsExporting(false);
    }
  };

  return (
    <div className="flex flex-col h-full bg-alabaster rounded-xl border border-sand overflow-hidden">
      {/* Top Preview Controls Bar */}
      <div className="bg-ivory px-4 py-2.5 border-b border-sand flex flex-wrap items-center justify-between gap-2 no-print">
        <div className="flex items-center gap-2">
          <span className="text-xs font-semibold text-obsidian">
            A4 Preview
          </span>
          <span className="text-[11px] px-2 py-0.5 rounded-full bg-espresso-tint text-espresso border border-espresso-border font-medium capitalize">
            {templateId}
          </span>
          {data.atsAnalysis?.score > 0 && (
            <button
              type="button"
              onClick={onOpenAtsModal}
              className="flex items-center gap-1 text-[11px] px-2 py-0.5 rounded-full bg-moss-tint text-moss font-medium border border-moss-border hover:bg-moss/15 transition-colors"
              title="Click to view or run ATS scan"
            >
              <Sparkles className="w-3 h-3" />
              {data.atsAnalysis.isSample ? "Sample ATS" : "ATS"}: {data.atsAnalysis.score}%
            </button>
          )}
        </div>

        {/* Zoom & Action Buttons */}
        <div className="flex items-center gap-1.5">
          <div className="flex items-center bg-alabaster border border-sand rounded-lg p-0.5 text-xs text-charcoal-muted">
            <button
              type="button"
              onClick={() => setManualZoom(Math.max(40, zoom - 10))}
              aria-label="Zoom out preview"
              title="Zoom Out"
              className="p-1.5 hover:text-obsidian rounded hover:bg-ivory transition-colors"
            >
              <ZoomOut className="w-3.5 h-3.5" />
            </button>
            <button
              type="button"
              onClick={() => setManualZoom(null)}
              title="Reset to auto-fit width"
              className="px-2 font-mono text-[11px] min-w-[46px] text-center font-medium hover:text-obsidian"
            >
              {zoom}%
            </button>
            <button
              type="button"
              onClick={() => setManualZoom(Math.min(130, zoom + 10))}
              aria-label="Zoom in preview"
              title="Zoom In"
              className="p-1.5 hover:text-obsidian rounded hover:bg-ivory transition-colors"
            >
              <ZoomIn className="w-3.5 h-3.5" />
            </button>
          </div>

          <Button
            variant="secondary"
            size="sm"
            onClick={handlePrint}
            title="Browser Print / Native Save as PDF"
          >
            <Printer className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Print</span>
          </Button>

          <Button
            variant="primary"
            size="sm"
            onClick={handleDownloadPDF}
            disabled={isExporting}
          >
            <FileDown className="w-3.5 h-3.5" />
            <span>{isExporting ? "Exporting..." : "Export PDF"}</span>
          </Button>
        </div>
      </div>

      {/* Printable Sheet Viewport */}
      <div
        ref={viewportRef}
        className="flex-1 overflow-auto p-4 sm:p-6 bg-sand/35 flex justify-center items-start"
      >
        <div style={{ zoom: zoom / 100 }} className="transition-all duration-150">
          <div
            ref={resumeRef}
            id="resume-printable"
            className={`resume-sheet bg-white shadow-lg border border-sand/80 rounded-sm p-8 sm:p-12 w-[210mm] min-h-[297mm] box-border text-slate-800 ${getFontClass()}`}
          >
            {templateId === "modern" && <ModernTemplate data={data} />}
            {templateId === "executive" && <ExecutiveTemplate data={data} />}
            {templateId === "tech" && <TechTemplate data={data} />}
            {templateId === "compact" && <CompactTemplate data={data} />}
          </div>
        </div>
      </div>
    </div>
  );
}
