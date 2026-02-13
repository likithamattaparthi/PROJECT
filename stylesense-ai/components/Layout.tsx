
import React from 'react';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  return (
    <div className="min-h-screen flex flex-col">
      <header className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-black rounded-full flex items-center justify-center">
            <span className="text-white font-bold text-xs">S</span>
          </div>
          <h1 className="text-2xl font-semibold tracking-tight uppercase">StyleSense AI</h1>
        </div>
        <nav className="hidden md:flex gap-8 text-sm font-medium uppercase tracking-widest text-gray-500">
          <a href="#" className="text-black hover:text-gray-600 transition-colors">Recommendations</a>
          <a href="#" className="hover:text-gray-600 transition-colors">Vision Lab</a>
          <a href="#" className="hover:text-gray-600 transition-colors">Trends</a>
          <a href="#" className="hover:text-gray-600 transition-colors">About</a>
        </nav>
        <button className="bg-black text-white px-5 py-2 text-xs uppercase tracking-widest rounded-full hover:bg-gray-800 transition-all">
          Profile
        </button>
      </header>
      <main className="flex-grow container mx-auto px-4 py-8">
        {children}
      </main>
      <footer className="py-8 border-t border-gray-200 text-center text-xs text-gray-400 uppercase tracking-widest">
        &copy; 2024 StyleSense AI — Powered by Gemini
      </footer>
    </div>
  );
};

export default Layout;
