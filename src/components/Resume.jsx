import { useState, useEffect, useRef } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { AiOutlineDownload } from "react-icons/ai";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

function Resume() {
    const containerRef = useRef(null);
    const [pageWidth, setPageWidth] = useState(760);

    useEffect(() => {
        const updateWidth = () => {
            const container = containerRef.current;
            const width = container ? container.offsetWidth : window.innerWidth - 48;
            setPageWidth(Math.min(width - 24, 760));
        };

        updateWidth();
        window.addEventListener("resize", updateWidth);
        return () => window.removeEventListener("resize", updateWidth);
    }, []);

    return (
        <section id="resume" className="min-h-screen container mx-auto px-6 py-16">
            <h2 className="text-4xl font-semibold text-center text-sky-400 drop-shadow-lg shadow-amber-500">
                Resumé
            </h2>

            <div className="flex justify-center mt-6 mb-6">
                <a
                    href="/assets/JatinLakhorkar.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2 shadow-md hover:bg-blue-700"
                >
                    <AiOutlineDownload className="text-xl" />
                    Download
                </a>
            </div>

            {/* PDF Viewer with Rounded & 3D Shadow */}
            <div className="flex justify-center px-2 sm:px-4 md:px-6">
                <div
                    ref={containerRef}
                    className="rounded-xl shadow-2xl p-2 bg-white w-full sm:w-11/12 md:w-5/6 lg:w-2/3 max-w-3xl"
                >
                    <Document file="/assets/JatinLakhorkar.pdf">
                        <Page pageNumber={1} width={pageWidth} />
                    </Document>
                </div>
            </div>

            <div className="flex justify-center mt-6 mb-6">
                <a
                    href="/assets/JatinLakhorkar.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2 shadow-md hover:bg-blue-700"
                >
                    <AiOutlineDownload className="text-xl" />
                    Download
                </a>
            </div>
        </section>
    );
}

export default Resume;
