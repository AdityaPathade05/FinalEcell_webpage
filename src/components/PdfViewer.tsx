import React, { useEffect, useRef, useState } from 'react';
import * as pdfjsLib from 'pdfjs-dist';
import { ZoomIn, ZoomOut, RotateCcw, Download, ExternalLink, Loader2, AlertCircle } from 'lucide-react';

// Setup worker to use self-hosted static worker file
if (typeof window !== 'undefined') {
  pdfjsLib.GlobalWorkerOptions.workerSrc = '/pdf.worker.min.js';
}

interface PdfViewerProps {
  pdfUrl: string;
  title: string;
}

interface PdfPageCanvasProps {
  pdf: pdfjsLib.PDFDocumentProxy;
  pageNum: number;
  scale: number;
  totalPages: number;
}

const PdfPageCanvas: React.FC<PdfPageCanvasProps> = ({ pdf, pageNum, scale, totalPages }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [rendered, setRendered] = useState(false);

  useEffect(() => {
    let renderTask: any = null;
    let isCancelled = false;

    const renderPage = async () => {
      try {
        const page = await pdf.getPage(pageNum);
        if (isCancelled || !canvasRef.current) return;

        const canvas = canvasRef.current;
        const context = canvas.getContext('2d');
        if (!context) return;

        const viewport = page.getViewport({ scale });
        const pixelRatio = window.devicePixelRatio || 1;

        canvas.width = Math.floor(viewport.width * pixelRatio);
        canvas.height = Math.floor(viewport.height * pixelRatio);
        canvas.style.width = `${Math.floor(viewport.width)}px`;
        canvas.style.height = `${Math.floor(viewport.height)}px`;

        const transform = pixelRatio !== 1 ? [pixelRatio, 0, 0, pixelRatio, 0, 0] : null;

        renderTask = page.render({
          canvasContext: context,
          viewport: viewport,
          transform: transform || undefined,
        });

        await renderTask.promise;
        if (!isCancelled) {
          setRendered(true);
        }
      } catch (err: any) {
        if (err?.name !== 'RenderingCancelledException') {
          console.error(`Page ${pageNum} render error:`, err);
        }
      }
    };

    renderPage();

    return () => {
      isCancelled = true;
      if (renderTask) {
        try {
          renderTask.cancel();
        } catch (_) {}
      }
    };
  }, [pdf, pageNum, scale]);

  return (
    <div className="flex flex-col items-center gap-2.5 w-full max-w-full">
      {/* Page Badge */}
      <div className="flex items-center gap-2 px-3.5 py-1 rounded-full bg-black/70 border border-white/10 text-xs font-bold text-amber-400 backdrop-blur-md shadow-lg">
        <span>Page {pageNum} of {totalPages}</span>
      </div>

      {/* Canvas Paper Container */}
      <div className="relative rounded-2xl overflow-hidden shadow-[0_25px_60px_rgba(0,0,0,0.85)] border border-white/10 bg-white transition-transform duration-200">
        <canvas ref={canvasRef} className="block max-w-full h-auto" />
      </div>
    </div>
  );
};

export const PdfViewer: React.FC<PdfViewerProps> = ({ pdfUrl, title }) => {
  const [numPages, setNumPages] = useState<number>(0);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [scale, setScale] = useState<number>(1.1);
  const containerRef = useRef<HTMLDivElement>(null);
  const pdfDocRef = useRef<pdfjsLib.PDFDocumentProxy | null>(null);

  // Load Document
  useEffect(() => {
    let isCancelled = false;
    setLoading(true);
    setError(null);

    const loadPdf = async () => {
      try {
        const loadingTask = pdfjsLib.getDocument(pdfUrl);
        const pdf = await loadingTask.promise;
        if (isCancelled) return;
        pdfDocRef.current = pdf;
        setNumPages(pdf.numPages);
        setLoading(false);
      } catch (err: any) {
        if (isCancelled) return;
        console.error('Error loading PDF with pdfjs:', err);
        setError(err?.message || 'Failed to load PDF');
        setLoading(false);
      }
    };

    loadPdf();

    return () => {
      isCancelled = true;
    };
  }, [pdfUrl]);

  // Adjust default scale dynamically based on screen width
  useEffect(() => {
    const handleResize = () => {
      if (containerRef.current) {
        const width = containerRef.current.clientWidth;
        if (width < 640) {
          setScale(0.55); // Mobile
        } else if (width < 1024) {
          setScale(0.85); // Tablet
        } else {
          setScale(1.15); // Desktop
        }
      }
    };

    handleResize();
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, [numPages]);

  const handleZoomIn = () => setScale((s) => Math.min(s + 0.15, 2.5));
  const handleZoomOut = () => setScale((s) => Math.max(s - 0.15, 0.45));
  const handleResetZoom = () => {
    if (containerRef.current) {
      const width = containerRef.current.clientWidth;
      if (width < 640) setScale(0.55);
      else if (width < 1024) setScale(0.85);
      else setScale(1.15);
    } else {
      setScale(1.0);
    }
  };

  return (
    <div className="w-full h-full flex flex-col bg-[#0d0d12] overflow-hidden select-none">
      {/* Viewer Sub-Header / Tool Controls (Clean & Minimal) */}
      <div className="h-12 px-4 sm:px-6 flex items-center justify-between bg-[#121218] border-b border-white/10 text-xs text-slate-300 z-10 flex-shrink-0">
        <div className="flex items-center gap-2">
          <span className="font-bold text-amber-400">Document Reader</span>
          <span className="text-white/20">•</span>
          <span className="text-slate-400">
            {numPages > 0 ? `${numPages} Pages` : 'Loading...'}
          </span>
        </div>

        {/* Zoom Controls */}
        <div className="flex items-center gap-1 bg-black/50 rounded-xl p-1 border border-white/10 shadow-inner">
          <button
            onClick={handleZoomOut}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Zoom Out"
          >
            <ZoomOut className="w-4 h-4" />
          </button>
          <span className="px-2 text-[11px] font-mono font-bold text-amber-300 min-w-[48px] text-center">
            {Math.round(scale * 100)}%
          </span>
          <button
            onClick={handleZoomIn}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-300 hover:text-white transition-colors cursor-pointer"
            title="Zoom In"
          >
            <ZoomIn className="w-4 h-4" />
          </button>
          <button
            onClick={handleResetZoom}
            className="p-1 rounded-lg hover:bg-white/10 text-slate-400 hover:text-white transition-colors ml-0.5 cursor-pointer"
            title="Fit to Screen"
          >
            <RotateCcw className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Right download action */}
        <div className="flex items-center gap-2">
          <a
            href={pdfUrl}
            download="ECELL_BLOG_1.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-1 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 hover:text-white border border-white/10 transition-colors cursor-pointer font-medium"
            title="Download PDF"
          >
            <Download className="w-3.5 h-3.5 text-amber-400" />
            <span className="hidden sm:inline">Download</span>
          </a>
        </div>
      </div>

      {/* Pages Container */}
      <div 
        ref={containerRef}
        className="flex-1 w-full overflow-y-auto overflow-x-auto p-4 sm:p-8 flex flex-col items-center gap-10 bg-[#07070a] relative scroll-smooth"
      >
        {loading && (
          <div className="flex flex-col items-center justify-center my-auto py-24 text-center gap-3">
            <Loader2 className="w-9 h-9 text-amber-400 animate-spin" />
            <p className="text-sm font-bold text-white">Rendering Document Pages...</p>
            <p className="text-xs text-slate-400">Loading high-resolution presentation</p>
          </div>
        )}

        {error && (
          <div className="flex flex-col items-center justify-center my-auto py-16 max-w-md text-center p-6 rounded-2xl bg-white/5 border border-white/10">
            <AlertCircle className="w-10 h-10 text-amber-400 mb-3" />
            <p className="text-base font-bold text-white mb-2">Unable to render canvas preview</p>
            <p className="text-xs text-slate-400 mb-5">{error}</p>
            <div className="flex items-center gap-3">
              <a
                href={pdfUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-500 text-black font-bold text-xs hover:bg-amber-400 transition-colors"
              >
                <ExternalLink className="w-4 h-4" />
                <span>Open File Directly</span>
              </a>
            </div>
          </div>
        )}

        {!loading && !error && pdfDocRef.current && (
          Array.from({ length: numPages }, (_, i) => i + 1).map((pageNum) => (
            <PdfPageCanvas
              key={pageNum}
              pdf={pdfDocRef.current!}
              pageNum={pageNum}
              scale={scale}
              totalPages={numPages}
            />
          ))
        )}
      </div>
    </div>
  );
};
