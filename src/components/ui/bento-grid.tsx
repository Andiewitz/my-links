import { cn } from "@/lib/utils";

export interface BentoItem {
  title: string;
  description: string;
  icon: React.ReactNode;
  status?: string;
  tags?: string[];
  meta?: string;
  cta?: string;
  colSpan?: number;
  hasPersistentHover?: boolean;
  url?: string;
}

interface BentoGridProps {
  items: BentoItem[];
}

function BentoGrid({ items }: BentoGridProps) {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-3 w-full">
      {items.map((item, index) => {
        const Wrapper = item.url ? "a" : "div";
        const wrapperProps = item.url
          ? { href: item.url, target: "_blank", rel: "noopener noreferrer" }
          : {};

        return (
          <Wrapper
            key={index}
            {...(wrapperProps as any)}
            className={cn(
              "group relative p-5 rounded-2xl overflow-hidden transition-all duration-300",
              "border border-white/10 bg-white/5 backdrop-blur-sm",
              "hover:shadow-[0_4px_24px_rgba(139,92,246,0.15)]",
              "hover:-translate-y-0.5 will-change-transform cursor-pointer",
              item.colSpan === 2 ? "md:col-span-2" : "col-span-1",
              {
                "shadow-[0_4px_24px_rgba(139,92,246,0.12)] -translate-y-0.5 border-violet-500/20":
                  item.hasPersistentHover,
              }
            )}
          >
            {/* Dot grid bg */}
            <div
              className={cn(
                "absolute inset-0 transition-opacity duration-300",
                item.hasPersistentHover
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100"
              )}
            >
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(139,92,246,0.06)_1px,transparent_1px)] bg-[length:20px_20px]" />
            </div>

            {/* Gradient border shimmer */}
            <div
              className={cn(
                "absolute inset-0 -z-10 rounded-2xl p-px bg-gradient-to-br from-violet-500/30 via-transparent to-pink-500/20 transition-opacity duration-300",
                item.hasPersistentHover
                  ? "opacity-100"
                  : "opacity-0 group-hover:opacity-100"
              )}
            />

            <div className="relative flex flex-col space-y-3 h-full">
              {/* Top row: icon + status badge */}
              <div className="flex items-center justify-between">
                <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-white/10 group-hover:bg-violet-500/20 transition-all duration-300">
                  {item.icon}
                </div>
                {item.status && (
                  <span
                    className={cn(
                      "text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-widest",
                      "bg-white/10 text-white/60",
                      "transition-colors duration-300 group-hover:bg-violet-500/20 group-hover:text-violet-300"
                    )}
                  >
                    {item.status}
                  </span>
                )}
              </div>

              {/* Title + meta + description */}
              <div className="space-y-1.5 flex-1">
                <h3 className="font-semibold text-white tracking-tight text-[15px] leading-tight">
                  {item.title}
                  {item.meta && (
                    <span className="ml-2 text-[11px] text-white/40 font-normal">
                      {item.meta}
                    </span>
                  )}
                </h3>
                <p className="text-[13px] text-white/50 leading-snug">
                  {item.description}
                </p>
              </div>

              {/* Tags + CTA */}
              <div className="flex items-center justify-between mt-auto pt-2">
                <div className="flex items-center flex-wrap gap-1.5 text-[11px] text-white/40">
                  {item.tags?.map((tag, i) => (
                    <span
                      key={i}
                      className="px-2 py-0.5 rounded-md bg-white/8 backdrop-blur-sm hover:bg-white/15 transition-all duration-200"
                    >
                      #{tag}
                    </span>
                  ))}
                </div>
                <span className="text-[11px] text-violet-400 opacity-0 group-hover:opacity-100 transition-opacity font-medium">
                  {item.cta || "Visit →"}
                </span>
              </div>
            </div>
          </Wrapper>
        );
      })}
    </div>
  );
}

export { BentoGrid };
