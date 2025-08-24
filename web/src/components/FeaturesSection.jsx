import { Zap, Shield, Globe, Smartphone } from 'lucide-react';

const features = [
  {
    icon: Zap,
    title: "Fast Conversion",
    description: "Convert multiple PNG files to PDF in seconds with our optimized processing"
  },
  {
    icon: Shield,
    title: "Secure & Private",
    description: "Your files are processed securely and deleted automatically after conversion"
  },
  {
    icon: Globe,
    title: "No Installation",
    description: "Works directly in your browser without any software installation required"
  },
  {
    icon: Smartphone,
    title: "Mobile Friendly",
    description: "Convert files on any device - desktop, tablet, or mobile phone"
  }
];

export function FeaturesSection() {
  return (
    <section className="py-16 sm:py-24 bg-gray-50 dark:bg-[#1E1E1E]">
      <div className="max-w-6xl mx-auto px-4 sm:px-8">
        <div className="text-center mb-16">
          <span className="inline-block px-3 py-1 bg-blue-200 dark:bg-blue-900 text-blue-800 dark:text-blue-200 text-sm font-medium rounded-full mb-6">
            Features
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-gray-100 mb-4 font-jetbrains-mono">
            Why Choose Our Converter?
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-jetbrains-mono">
            Professional-grade PNG to PDF conversion with enterprise features
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => (
            <div key={index} className="bg-white dark:bg-[#262626] rounded-xl p-6 text-center shadow-lg dark:shadow-none dark:ring-1 dark:ring-gray-700">
              <div className="w-12 h-12 mx-auto mb-4 bg-blue-100 dark:bg-blue-900 rounded-lg flex items-center justify-center">
                <feature.icon className="text-blue-600 dark:text-blue-400" size={24} />
              </div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-3 font-jetbrains-mono">
                {feature.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-300 text-sm leading-relaxed font-jetbrains-mono">
                {feature.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}