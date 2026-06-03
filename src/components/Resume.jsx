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

        const handleResize = () => {
            setWidth(window.innerWidth);
        };

        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    return (
        <section id="resume" className="min-h-screen container mx-auto px-6 py-16 ">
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
                <div className="rounded-xl shadow-2xl p-2 bg-white w-full sm:w-11/12 md:w-5/6 lg:w-3/4 max-w-4xl">
                    <Document file="/assets/JatinLakhorkar.pdf">
                        <Page
                            pageNumber={1}
                            scale={
                                width < 640 ? 0.5 :
                                    width < 768 ? 0.7 :
                                        width < 1024 ? 0.9 :
                                            width < 1280 ? 1.1 :
                                                1.3
                            }
                        />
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
