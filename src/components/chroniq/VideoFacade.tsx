import { useState } from "react";
import { Play } from "lucide-react";

interface VideoFacadeProps {
  videoId?: string;
  title?: string;
}

export function VideoFacade({
  videoId = "RpPOG_kULes",
  title = "Inside ChroniqAI Gravity · System Walkthrough",
}: VideoFacadeProps) {
  const [isPlaying, setIsPlaying] = useState(false);

  return (
    <div className="relative w-full aspect-video rounded-2xl overflow-hidden border border-[#1B2738] bg-[#070B13] shadow-[0_24px_60px_-18px_rgba(0,0,0,0.8)]">
      {isPlaying ? (
        <iframe
          className="absolute inset-0 w-full h-full border-0"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`}
          title={title}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          referrerPolicy="strict-origin-when-cross-origin"
          allowFullScreen
        />
      ) : (
        <button
          type="button"
          onClick={() => setIsPlaying(true)}
          aria-label={`Play video: ${title}`}
          className="group relative w-full h-full flex items-center justify-center cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#4295FF]"
        >
          {/* High-clarity video thumbnail with gentle editorial contrast vignette */}
          <img
            src={`https://i.ytimg.com/vi/${videoId}/maxresdefault.jpg`}
            alt={title}
            loading="lazy"
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:opacity-95 group-hover:scale-[1.02] transition-all duration-500"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(5,8,15,0.12)_0%,rgba(5,8,15,0.52)_100%)] group-hover:bg-[radial-gradient(circle_at_center,rgba(5,8,15,0.06)_0%,rgba(5,8,15,0.42)_100%)] transition-colors duration-300"
          />

          {/* Refined Centered Play Trigger */}
          <div className="relative z-10 flex items-center justify-center">
            <span
              aria-hidden="true"
              className="w-20 h-20 rounded-full border border-white/25 bg-[#05080F]/25 backdrop-blur-sm group-hover:scale-105 group-hover:border-[#4295FF]/70 transition-all duration-300"
            />
            <span className="absolute w-14 h-14 rounded-full bg-[#0066FF] text-[#F5F7FA] flex items-center justify-center shadow-[0_10px_30px_rgba(0,102,255,0.55)] group-hover:bg-[#1a75ff] group-hover:scale-105 transition-all duration-300">
              <Play size={20} fill="currentColor" className="ml-0.5" />
            </span>
          </div>
        </button>
      )}
    </div>
  );
}
