import { useEffect, useRef } from "react";
import { ChevronDown } from "lucide-react";

export function Hero() {
  const titleRef = useRef<HTMLHeadingElement>(null);
  const subtitleRef = useRef<HTMLParagraphElement>(null);
  const arrowRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Animate title
    if (titleRef.current) {
      titleRef.current.style.opacity = "0";
      titleRef.current.style.transform = "translateY(30px)";
      setTimeout(() => {
        if (titleRef.current) {
          titleRef.current.style.transition = "all 1s cubic-bezier(0.4, 0, 0.2, 1)";
          titleRef.current.style.opacity = "1";
          titleRef.current.style.transform = "translateY(0)";
        }
      }, 200);
    }

    // Animate subtitle
    if (subtitleRef.current) {
      subtitleRef.current.style.opacity = "0";
      setTimeout(() => {
        if (subtitleRef.current) {
          subtitleRef.current.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          subtitleRef.current.style.opacity = "1";
        }
      }, 600);
    }

    // Animate arrow
    if (arrowRef.current) {
      arrowRef.current.style.opacity = "0";
      setTimeout(() => {
        if (arrowRef.current) {
          arrowRef.current.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          arrowRef.current.style.opacity = "1";
        }
      }, 1000);
    }
  }, []);

  const scrollToServices = () => {
    const servicesSection = document.getElementById("services");
    if (servicesSection) {
      servicesSection.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <section className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      {/* Content */}
      <div className="relative z-10 text-center">
        <h1
          ref={titleRef}
          className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-bold text-white tracking-[0.2em] mb-6"
          style={{
            textShadow: "0 0 60px rgba(255, 255, 255, 0.15), 0 0 120px rgba(59, 130, 246, 0.1)",
            fontFamily: "'Space Grotesk', Inter, system-ui, sans-serif",
          }}
        >
          SN0VV
        </h1>
        <p
          ref={subtitleRef}
          className="text-lg sm:text-xl text-white/60 font-light tracking-wider"
        >
          Personal Services Hub
        </p>
      </div>

      {/* Scroll indicator */}
      <div
        ref={arrowRef}
        onClick={scrollToServices}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 cursor-pointer group"
      >
        <div className="animate-bounce">
          <ChevronDown className="w-8 h-8 text-white/40 group-hover:text-white/70 transition-colors duration-300" />
        </div>
      </div>
    </section>
  );
}
