import React, { useState, useEffect, useRef } from "react";
import pdf from "../../Assets/resume1.pdf";
import { AiOutlineDownload } from "react-icons/ai";
import { Document, Page, pdfjs } from "react-pdf";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = `//cdnjs.cloudflare.com/ajax/libs/pdf.js/${pdfjs.version}/pdf.worker.min.js`;

function ResumeNew() {
  const viewerRef = useRef(null);
  const [pdfWidth, setPdfWidth] = useState(
    Math.min(Math.max(window.innerWidth - 64, 240), 860)
  );

  useEffect(() => {
    const updateWidth = () => {
      const container = viewerRef.current;
      if (container) {
        const styles = window.getComputedStyle(container);
        const padX =
          (parseFloat(styles.paddingLeft) || 0) +
          (parseFloat(styles.paddingRight) || 0);
        const available = container.clientWidth - padX;
        if (available > 0) {
          setPdfWidth(Math.min(available, 860));
          return;
        }
      }
      setPdfWidth(Math.min(Math.max(window.innerWidth - 64, 240), 860));
    };

    updateWidth();
    window.addEventListener("resize", updateWidth, { passive: true });

    let observer;
    if (typeof ResizeObserver !== "undefined" && viewerRef.current) {
      observer = new ResizeObserver(updateWidth);
      observer.observe(viewerRef.current);
    }

    return () => {
      window.removeEventListener("resize", updateWidth);
      if (observer) observer.disconnect();
    };
  }, []);

  return (
    <main className="resume-page">
      <div className="bg-grid" aria-hidden="true" />
      <div className="wrap" style={{ position: "relative", zIndex: 1 }}>
        <span className="section-label">Resume</span>
        <h1 className="section-title" style={{ marginBottom: "2rem" }}>My resume.</h1>

        <div className="resume-actions">
          <a
            href={pdf}
            target="_blank"
            rel="noreferrer"
            className="btn-primary-custom"
          >
            <AiOutlineDownload /> Download PDF
          </a>
        </div>

        <div className="resume-viewer" ref={viewerRef}>
          <Document file={pdf} className="resume-document">
            <Page pageNumber={1} width={pdfWidth} renderTextLayer={false} />
            <Page pageNumber={2} width={pdfWidth} renderTextLayer={false} />
          </Document>
        </div>
      </div>
    </main>
  );
}

export default ResumeNew;
