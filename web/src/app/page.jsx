import { useState } from "react";
import { Header } from "../components/Header";
import { ConverterSection } from "../components/ConverterSection";
import { HowItWorksSection } from "../components/HowItWorksSection";
import { FeaturesSection } from "../components/FeaturesSection";
import { FileImage, Star } from "lucide-react";

export default function HomePage() {
  const [activeSection, setActiveSection] = useState("converter");

  return (
    <div className="min-h-screen bg-white dark:bg-[#121212]">
      <Header />

      {/* Navigation */}
      <div className="pt-20 bg-gray-50 dark:bg-[#1E1E1E]">
        <div className="max-w-4xl mx-auto px-4 sm:px-8">
          <div className="flex justify-center space-x-4 pb-8">
            <button
              onClick={() => setActiveSection("converter")}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-jetbrains-mono transition-colors ${
                activeSection === "converter"
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-[#262626] text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700"
              }`}
            >
              <FileImage size={20} />
              <span>Converter</span>
            </button>
            <button
              onClick={() => setActiveSection("features")}
              className={`flex items-center space-x-2 px-6 py-3 rounded-lg font-jetbrains-mono transition-colors ${
                activeSection === "features"
                  ? "bg-blue-600 text-white"
                  : "bg-white dark:bg-[#262626] text-gray-700 dark:text-gray-300 hover:bg-blue-50 dark:hover:bg-gray-700"
              }`}
            >
              <Star size={20} />
              <span>Features</span>
            </button>
          </div>
        </div>
      </div>

      {/* Content Sections */}
      {activeSection === "converter" && <ConverterSection />}
      {activeSection === "features" && <FeaturesSection />}

      <HowItWorksSection />
    </div>
  );
}
