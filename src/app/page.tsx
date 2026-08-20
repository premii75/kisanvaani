"use client";

import { useState } from "react";
import { Upload, Camera, Send, Loader2, Leaf } from "lucide-react";
import ReactMarkdown from "react-markdown";

export default function Home() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);
  const [file, setFile] = useState<File | null>(null);
  const [query, setQuery] = useState("");
  const [language, setLanguage] = useState("Hindi");
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      const selected = e.target.files[0];
      setFile(selected);
      setSelectedImage(URL.createObjectURL(selected));
    }
  };

  const handleAnalyze = async () => {
    if (!file) {
      setError("Please upload an image of the plant/crop.");
      return;
    }
    setLoading(true);
    setError(null);
    setResult(null);

    try {
      const reader = new FileReader();
      reader.readAsDataURL(file);
      reader.onloadend = async () => {
        const base64data = reader.result?.toString().split(",")[1];
        if (!base64data) throw new Error("Failed to process image");

        const response = await fetch("/api/analyze", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            image: base64data,
            mimeType: file.type,
            query,
            language,
          }),
        });

        if (!response.ok) {
           const errData = await response.json();
           throw new Error(errData.error || "Failed to analyze image");
        }

        const data = await response.json();
        setResult(data.result);
        setLoading(false);
      };
    } catch (err: any) {
      setError(err.message || "An error occurred");
      setLoading(false);
    } 
  };

  return (
    <main className="min-h-screen p-4 md:p-8 font-sans text-gray-900">
      <div className="max-w-2xl mx-auto space-y-6">
        <header className="text-center space-y-2">
          <div className="flex justify-center items-center space-x-2 text-green-700">
            <Leaf size={32} />
            <h1 className="text-3xl font-bold tracking-tight">KisanVaani</h1>
          </div>
          <p className="text-green-800 text-sm md:text-base">
            AI Crop Disease Diagnosis & Advisory Assistant
          </p>
        </header>

        <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-4 md:p-6 space-y-6">
          
          {/* Image Upload */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              1. Upload Crop Image
            </label>
            <div className="flex items-center justify-center w-full">
              <label
                htmlFor="dropzone-file"
                className="flex flex-col items-center justify-center w-full h-64 border-2 border-green-200 border-dashed rounded-xl cursor-pointer bg-green-50/50 hover:bg-green-50 transition-colors overflow-hidden"
              >
                {selectedImage ? (
                  <img src={selectedImage} alt="Crop" className="w-full h-full object-cover" />
                ) : (
                  <div className="flex flex-col items-center justify-center pt-5 pb-6">
                    <Upload className="w-10 h-10 mb-3 text-green-500" />
                    <p className="mb-2 text-sm text-gray-600">
                      <span className="font-semibold">Click to upload</span> or drag and drop
                    </p>
                  </div>
                )}
                <input id="dropzone-file" type="file" className="hidden" accept="image/*" onChange={handleImageChange} />
              </label>
            </div>
          </div>

          {/* Additional info */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              2. Any additional symptoms? (Optional)
            </label>
            <textarea
              className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none transition-all"
              rows={3}
              placeholder="E.g., Leaves are turning yellow since last week..."
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />
          </div>

          {/* Language selection */}
          <div className="space-y-3">
            <label className="block text-sm font-medium text-gray-700">
              3. Select Language
            </label>
            <select
              className="w-full rounded-xl border border-gray-200 p-3 text-sm focus:ring-2 focus:ring-green-500 focus:border-transparent outline-none bg-white"
              value={language}
              onChange={(e) => setLanguage(e.target.value)}
            >
              <option value="Hindi">Hindi (हिंदी)</option>
              <option value="Marathi">Marathi (मराठी)</option>
              <option value="Tamil">Tamil (தமிழ்)</option>
              <option value="Telugu">Telugu (తెలుగు)</option>
              <option value="English">English</option>
            </select>
          </div>

          <button
            onClick={handleAnalyze}
            disabled={loading || !file}
            className="w-full bg-green-600 hover:bg-green-700 text-white font-medium py-3 px-4 rounded-xl flex items-center justify-center space-x-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-sm"
          >
            {loading ? <Loader2 className="w-5 h-5 animate-spin" /> : <Send className="w-5 h-5" />}
            <span>{loading ? "Analyzing Crop..." : "Analyze Crop"}</span>
          </button>
        </div>

        {error && (
          <div className="bg-red-50 text-red-600 p-4 rounded-xl border border-red-100 text-sm">
            {error}
          </div>
        )}

        {result && (
          <div className="bg-white rounded-2xl shadow-sm border border-green-100 p-5 md:p-6 space-y-4">
            <h2 className="text-xl font-semibold text-gray-800 border-b pb-2">Analysis Results</h2>
            <div className="prose prose-green max-w-none prose-sm md:prose-base">
              <ReactMarkdown>{result}</ReactMarkdown>
            </div>
          </div>
        )}
      </div>
    </main>
  );
}
