import { useState, useCallback } from "react";
import { Upload, FileImage, Download, X, Loader2 } from "lucide-react";
import useUpload from "@/utils/useUpload";

export function ConverterSection() {
  const [files, setFiles] = useState([]);
  const [converting, setConverting] = useState(false);
  const [convertedFiles, setConvertedFiles] = useState([]);
  const [error, setError] = useState(null);
  const [upload, { loading: uploading }] = useUpload();

  const handleFileSelect = useCallback((event) => {
    const selectedFiles = Array.from(event.target.files);
    const pngFiles = selectedFiles.filter((file) => file.type === "image/png");

    if (pngFiles.length !== selectedFiles.length) {
      setError("Please select only PNG files");
      return;
    }

    setFiles((prev) => [...prev, ...pngFiles]);
    setError(null);
  }, []);

  const handleDrop = useCallback((event) => {
    event.preventDefault();
    const droppedFiles = Array.from(event.dataTransfer.files);
    const pngFiles = droppedFiles.filter((file) => file.type === "image/png");

    if (pngFiles.length !== droppedFiles.length) {
      setError("Please drop only PNG files");
      return;
    }

    setFiles((prev) => [...prev, ...pngFiles]);
    setError(null);
  }, []);

  const handleDragOver = useCallback((event) => {
    event.preventDefault();
  }, []);

  const removeFile = useCallback((index) => {
    setFiles((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const clearQueue = useCallback(() => {
    setFiles([]);
    setConvertedFiles([]);
    setError(null);
  }, []);

  const convertToPDF = useCallback(async () => {
    if (files.length === 0) return;

    setConverting(true);
    setError(null);

    try {
      const converted = [];

      for (const file of files) {
        // Upload file first using the correct useUpload API
        const { url: imageUrl, error: uploadError } = await upload({
          file: file,
        });

        if (uploadError) {
          throw new Error(uploadError);
        }

        // Convert to PDF
        const response = await fetch("/api/convert-to-pdf", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            imageUrl,
            fileName: file.name.replace(".png", ".pdf"),
          }),
        });

        if (!response.ok) {
          throw new Error("Conversion failed");
        }

        const result = await response.json();
        converted.push({
          originalName: file.name,
          pdfUrl: result.pdfUrl,
          pdfName: result.fileName,
        });
      }

      setConvertedFiles(converted);
    } catch (error) {
      console.error("Conversion error:", error);
      setError(error.message || "Failed to convert files");
    } finally {
      setConverting(false);
    }
  }, [files, upload]);

  const downloadFile = useCallback((url, fileName) => {
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }, []);

  const downloadAll = useCallback(() => {
    convertedFiles.forEach((file) => {
      downloadFile(file.pdfUrl, file.pdfName);
    });
  }, [convertedFiles, downloadFile]);

  return (
    <section className="pt-24 pb-16 sm:pb-20 bg-gray-50 dark:bg-[#1E1E1E]">
      <div className="max-w-4xl mx-auto px-4 sm:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-gray-100 mb-4 font-jetbrains-mono">
            PNG to PDF Converter
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-jetbrains-mono">
            Convert your PNG images to PDF format quickly and easily
          </p>
        </div>

        {/* Upload Area */}
        <div className="bg-white dark:bg-[#262626] rounded-2xl shadow-xl dark:shadow-none dark:ring-1 dark:ring-gray-700 p-8 mb-8">
          <div
            className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-12 text-center hover:border-blue-400 dark:hover:border-blue-500 transition-colors"
            onDrop={handleDrop}
            onDragOver={handleDragOver}
          >
            <Upload
              className="mx-auto mb-4 text-gray-400 dark:text-gray-500"
              size={48}
            />
            <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-2 font-jetbrains-mono">
              Drop Your PNG Files Here
            </h3>
            <p className="text-gray-600 dark:text-gray-400 mb-4 font-jetbrains-mono">
              or click to browse files
            </p>
            <input
              type="file"
              multiple
              accept=".png,image/png"
              onChange={handleFileSelect}
              className="hidden"
              id="fileInput"
            />
            <label
              htmlFor="fileInput"
              className="inline-block px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700 cursor-pointer transition-colors font-jetbrains-mono"
            >
              Choose Files
            </label>
          </div>

          {error && (
            <div className="mt-4 p-4 bg-red-100 dark:bg-red-900 border border-red-300 dark:border-red-700 rounded-lg">
              <p className="text-red-700 dark:text-red-300 font-jetbrains-mono">
                {error}
              </p>
            </div>
          )}

          {/* File List */}
          {files.length > 0 && (
            <div className="mt-8">
              <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-4 font-jetbrains-mono">
                Selected Files ({files.length})
              </h4>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {files.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-gray-100 dark:bg-gray-700 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <FileImage className="text-blue-500" size={20} />
                      <span className="text-sm text-gray-700 dark:text-gray-300 font-jetbrains-mono">
                        {file.name}
                      </span>
                      <span className="text-xs text-gray-500 dark:text-gray-400 font-jetbrains-mono">
                        ({(file.size / 1024 / 1024).toFixed(2)} MB)
                      </span>
                    </div>
                    <button
                      onClick={() => removeFile(index)}
                      className="text-gray-400 hover:text-red-500 transition-colors"
                    >
                      <X size={18} />
                    </button>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mt-6">
                <button
                  onClick={convertToPDF}
                  disabled={converting || files.length === 0}
                  className="flex-1 px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors font-jetbrains-mono flex items-center justify-center space-x-2"
                >
                  {converting ? (
                    <>
                      <Loader2 className="animate-spin" size={18} />
                      <span>Converting...</span>
                    </>
                  ) : (
                    <span>Convert to PDF</span>
                  )}
                </button>
                <button
                  onClick={clearQueue}
                  className="px-6 py-3 bg-gray-500 text-white rounded-lg hover:bg-gray-600 transition-colors font-jetbrains-mono"
                >
                  Clear Queue
                </button>
              </div>
            </div>
          )}

          {/* Converted Files */}
          {convertedFiles.length > 0 && (
            <div className="mt-8 pt-8 border-t border-gray-200 dark:border-gray-600">
              <div className="flex items-center justify-between mb-4">
                <h4 className="text-lg font-semibold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
                  Converted Files ({convertedFiles.length})
                </h4>
                <button
                  onClick={downloadAll}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors font-jetbrains-mono flex items-center space-x-2"
                >
                  <Download size={18} />
                  <span>Download All</span>
                </button>
              </div>
              <div className="space-y-2">
                {convertedFiles.map((file, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between p-3 bg-green-100 dark:bg-green-900 rounded-lg"
                  >
                    <div className="flex items-center space-x-3">
                      <FileImage className="text-green-500" size={20} />
                      <span className="text-sm text-gray-700 dark:text-gray-300 font-jetbrains-mono">
                        {file.pdfName}
                      </span>
                    </div>
                    <button
                      onClick={() => downloadFile(file.pdfUrl, file.pdfName)}
                      className="text-green-600 dark:text-green-400 hover:text-green-700 dark:hover:text-green-300 transition-colors"
                    >
                      <Download size={18} />
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
