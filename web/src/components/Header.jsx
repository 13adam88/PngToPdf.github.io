export function Header() {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white dark:bg-[#121212] border-b border-gray-200 dark:border-gray-800">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 py-3 flex justify-between items-center h-16">
        {/* Logo */}
        <div className="text-xl sm:text-2xl font-bold text-gray-900 dark:text-gray-100 font-jetbrains-mono">
          PNG to PDF
        </div>

        {/* Navigation menu - hidden on mobile, shown on larger screens */}
        <div className="hidden sm:flex space-x-4 lg:space-x-8">
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-jetbrains-mono">
            Converter
          </button>
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-jetbrains-mono">
            Features
          </button>
          <button className="text-gray-600 dark:text-gray-300 hover:text-gray-900 dark:hover:text-gray-100 transition-colors font-jetbrains-mono">
            How It Works
          </button>
        </div>

        {/* Language selector */}
        <select className="text-sm bg-transparent border border-gray-300 dark:border-gray-600 rounded px-2 py-1 text-gray-700 dark:text-gray-300 font-jetbrains-mono">
          <option>EN</option>
          <option>ES</option>
          <option>FR</option>
        </select>
      </div>
    </header>
  );
}