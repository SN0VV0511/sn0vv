import { Github, Heart } from "lucide-react";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative py-12 px-4 sm:px-6 lg:px-8">
      {/* Divider */}
      <div className="max-w-4xl mx-auto">
        <div className="w-full h-px bg-white/10 mb-12" />
        
        {/* Content */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          {/* Copyright */}
          <div className="text-white/40 text-sm">
            © {currentYear} SN0VV. All rights reserved.
          </div>

          {/* Powered by */}
          <div className="flex items-center gap-2 text-white/40 text-sm">
            <span>Powered by</span>
            <Heart className="w-4 h-4 text-red-400 fill-red-400" />
            <span>and</span>
            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1 text-white/50 hover:text-white/80 transition-colors duration-200"
            >
              <Github className="w-4 h-4" />
              <span>Open Source</span>
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
