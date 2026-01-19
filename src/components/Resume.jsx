import { useState, useEffect } from "react";
import { Document, Page, pdfjs } from "react-pdf";
import { AiOutlineDownload } from "react-icons/ai";
import "react-pdf/dist/esm/Page/AnnotationLayer.css";
import "react-pdf/dist/esm/Page/TextLayer.css";

pdfjs.GlobalWorkerOptions.workerSrc = new URL(
    "pdfjs-dist/build/pdf.worker.min.mjs",
    import.meta.url
).toString();

function Resume() {
    const [width, setWidth] = useState(1200);

    useEffect(() => {
        setWidth(window.innerWidth);
    }, []);

    return (
        <section id="resume" className="min-h-screen container mx-auto px-6 py-16 ">
            <h2 className="text-4xl font-semibold text-center text-sky-400 drop-shadow-lg shadow-amber-500">
                Resumé
            </h2>

            <div className="flex justify-center mt-6 mb-6">
                <a
                    href="/JatinLakhorkar.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2 shadow-md hover:bg-blue-700"
                >
                    <AiOutlineDownload className="text-xl" />
                    Download CV
                </a>
            </div>

            {/* PDF Viewer with Rounded & 3D Shadow */}
            <div className="flex justify-center">
                <div className="rounded-xl shadow-2xl p-2 bg-white">
                    <Document file="/JatinLakhorkar.pdf">
                        <Page
                            pageNumber={1}
                            scale={width > 786 ? 1.3 : 0.6}
                        />
                    </Document>
                </div>
            </div>

            <div className="flex justify-center mt-6 mb-6">
                <a
                    href="/JatinLakhorkar.pdf"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="bg-blue-600 text-white px-6 py-3 rounded flex items-center gap-2 shadow-md hover:bg-blue-700"
                >
                    <AiOutlineDownload className="text-xl" />
                    Download CV
                </a>
            </div>
        </section>
    );
}

export default Resume;
