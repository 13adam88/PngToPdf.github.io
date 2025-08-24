import { Upload, FileImage, Download } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: "Upload PNG Files",
    description: "Select or drag & drop your PNG images"
  },
  {
    icon: FileImage,
    title: "Convert to PDF",
    description: "We process your images and convert them to PDF format"
  },
  {
    icon: Download,
    title: "Download PDF",
    description: "Download your converted PDF files instantly"
  }
];

export function HowItWorksSection() {
  return (
    <section className="py-16 sm:py-24 bg-white dark:bg-[#121212]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 font-jetbrains-mono">
            How It Works
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-jetbrains-mono">
            Convert your PNG images to PDF in just three simple steps
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 lg:gap-12">
          {steps.map((step, index) => (
            <div key={index} className="text-center">
              <div className="w-16 h-16 mx-auto mb-6 bg-blue-100 dark:bg-blue-900 rounded-full flex items-center justify-center">
                <step.icon className="text-blue-600 dark:text-blue-400" size={32} />
              </div>
              <h3 className="text-xl font-semibold text-gray-900 dark:text-gray-100 mb-4 font-jetbrains-mono">
                {step.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 font-jetbrains-mono">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}