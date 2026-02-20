import { useEffect, useRef } from "react";
import { HardDrive, Play, Plus, ExternalLink } from "lucide-react";

interface Service {
  id: string;
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  status: "active" | "coming-soon";
}

const services: Service[] = [
  {
    id: "nas",
    title: "NAS System",
    description: "文件存储与管理系统，安全可靠的私有云存储方案",
    icon: <HardDrive className="w-8 h-8" />,
    href: "https://nas.sn0vv.top",
    status: "active",
  },
  {
    id: "media",
    title: "Media Center",
    description: "视频流媒体服务，随时随地观看你的收藏",
    icon: <Play className="w-8 h-8" />,
    href: "https://media.sn0vv.top",
    status: "coming-soon",
  },
  {
    id: "more",
    title: "More Services",
    description: "更多服务即将上线，敬请期待",
    icon: <Plus className="w-8 h-8" />,
    href: "#",
    status: "coming-soon",
  },
];

function ServiceCard({ service, index }: { service: Service; index: number }) {
  const cardRef = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (cardRef.current) {
      cardRef.current.style.opacity = "0";
      cardRef.current.style.transform = "translateY(30px)";
      setTimeout(() => {
        if (cardRef.current) {
          cardRef.current.style.transition = "all 0.6s cubic-bezier(0.4, 0, 0.2, 1)";
          cardRef.current.style.opacity = "1";
          cardRef.current.style.transform = "translateY(0)";
        }
      }, 800 + index * 150);
    }
  }, [index]);

  const isClickable = service.status === "active";

  return (
    <a
      ref={cardRef}
      href={isClickable ? service.href : undefined}
      onClick={(e) => {
        if (!isClickable) {
          e.preventDefault();
        }
      }}
      className={`
        relative group block p-8 rounded-2xl
        bg-white/[0.03] border border-white/[0.08]
        transition-all duration-300 ease-out
        ${isClickable 
          ? "hover:bg-white/[0.06] hover:border-white/20 hover:-translate-y-1 cursor-pointer" 
          : "cursor-default opacity-70"
        }
      `}
    >
      {/* Status badge */}
      <div className="absolute top-4 right-4">
        <span
          className={`
            px-3 py-1 text-xs font-medium rounded-full
            ${service.status === "active"
              ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
              : "bg-white/10 text-white/50 border border-white/10"
            }
          `}
        >
          {service.status === "active" ? "运行中" : "即将上线"}
        </span>
      </div>

      {/* Icon */}
      <div className="mb-6 text-white/70 group-hover:text-blue-400 transition-colors duration-300">
        {service.icon}
      </div>

      {/* Title */}
      <h3 className="text-xl font-semibold text-white mb-3 flex items-center gap-2">
        {service.title}
        {isClickable && (
          <ExternalLink className="w-4 h-4 text-white/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        )}
      </h3>

      {/* Description */}
      <p className="text-white/50 text-sm leading-relaxed">
        {service.description}
      </p>

      {/* Hover glow effect */}
      <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-blue-500/5 to-purple-500/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
    </a>
  );
}

export function Services() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    if (titleRef.current) {
      titleRef.current.style.opacity = "0";
      titleRef.current.style.transform = "translateY(20px)";
      setTimeout(() => {
        if (titleRef.current) {
          titleRef.current.style.transition = "all 0.8s cubic-bezier(0.4, 0, 0.2, 1)";
          titleRef.current.style.opacity = "1";
          titleRef.current.style.transform = "translateY(0)";
        }
      }, 600);
    }
  }, []);

  return (
    <section
      id="services"
      className="relative py-24 sm:py-32 px-4 sm:px-6 lg:px-8"
    >
      <div className="max-w-4xl mx-auto">
        {/* Section title */}
        <h2
          ref={titleRef}
          className="text-2xl sm:text-3xl font-semibold text-white text-center mb-16 tracking-wide"
        >
          My Services
        </h2>

        {/* Service cards grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service, index) => (
            <ServiceCard key={service.id} service={service} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
