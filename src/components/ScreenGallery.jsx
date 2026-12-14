import { useCallback, useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, X, Maximize2 } from "lucide-react";

const Lightbox = ({ screens, index, isMobile, onClose, onStep }) => {
  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onStep(1);
      if (e.key === "ArrowLeft") onStep(-1);
    };
    window.addEventListener("keydown", onKey);
    const { overflow } = document.body.style;
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [onClose, onStep]);

  const screen = screens[index];

  return createPortal(
    <motion.div
      className="fixed inset-0 z-[100] bg-black/90 backdrop-blur-md flex flex-col items-center justify-center p-4 sm:p-10"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label={screen.caption}
    >
      <button
        onClick={onClose}
        className="absolute top-5 right-5 w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-white transition-colors"
        aria-label="Close"
      >
        <X size={20} />
      </button>

      <AnimatePresence mode="wait">
        <motion.img
          key={screen.src}
          src={screen.src}
          alt={screen.caption}
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 0.97 }}
          transition={{ duration: 0.25 }}
          className={`object-contain rounded-xl border border-white/10 shadow-2xl ${
            isMobile ? "max-h-[80vh] w-auto" : "max-h-[78vh] max-w-full"
          }`}
        />
      </AnimatePresence>

      <div
        className="mt-5 flex items-center gap-5 text-white"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={() => onStep(-1)}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          aria-label="Previous screen"
        >
          <ChevronLeft size={20} />
        </button>
        <p className="text-sm text-white-700 min-w-[12rem] text-center">
          {screen.caption}
          <span className="block text-xs text-white-500 mt-0.5">
            {index + 1} / {screens.length}
          </span>
        </p>
        <button
          onClick={() => onStep(1)}
          className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors"
          aria-label="Next screen"
        >
          <ChevronRight size={20} />
        </button>
      </div>
    </motion.div>,
    document.body
  );
};

// Horizontal strip of project screenshots with arrow controls; click any one to open it full size.
const ScreenGallery = ({ screens, isMobile = false }) => {
  const [open, setOpen] = useState(null);
  const stripRef = useRef(null);
  const [edges, setEdges] = useState({ start: true, end: false });

  const close = useCallback(() => setOpen(null), []);
  const step = useCallback(
    (dir) => setOpen((i) => (i + dir + screens.length) % screens.length),
    [screens.length]
  );

  const updateEdges = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    setEdges({
      start: el.scrollLeft <= 4,
      end: el.scrollLeft + el.clientWidth >= el.scrollWidth - 4,
    });
  }, []);

  useEffect(() => {
    updateEdges();
    const el = stripRef.current;
    if (!el) return;
    const ro = new ResizeObserver(updateEdges);
    ro.observe(el);
    return () => ro.disconnect();
  }, [screens, updateEdges]);

  const scroll = (dir) => {
    const el = stripRef.current;
    if (el) el.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "absolute top-[38%] z-10 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-white/15 bg-black/70 text-white backdrop-blur transition-opacity hover:bg-black sm:flex";

  return (
    <>
      <div className="relative">
        <div
          ref={stripRef}
          onScroll={updateEdges}
          className="flex snap-x snap-mandatory gap-4 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {screens.map((screen, i) => (
            <button
              key={screen.src}
              onClick={() => setOpen(i)}
              className={`group shrink-0 snap-start text-left ${isMobile ? "w-36 sm:w-40" : "w-72 sm:w-80"}`}
            >
              <div className="relative overflow-hidden rounded-xl border border-white/[0.08] bg-zinc-900 transition-colors duration-300 group-hover:border-white/25">
                <img
                  src={screen.src}
                  alt={screen.caption}
                  loading="lazy"
                  className={`w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02] ${
                    isMobile ? "aspect-[9/19.5]" : "aspect-[16/10]"
                  }`}
                />
                <div className="absolute right-2 top-2 flex h-8 w-8 items-center justify-center rounded-full bg-black/60 text-white opacity-0 backdrop-blur transition-opacity group-hover:opacity-100">
                  <Maximize2 size={14} />
                </div>
              </div>
              <p className="mt-2.5 line-clamp-2 text-sm leading-snug text-zinc-400 group-hover:text-zinc-200">
                {screen.caption}
              </p>
            </button>
          ))}
        </div>

        {/* soft fade on the edge that has more screens behind it */}
        {!edges.start && (
          <div className="pointer-events-none absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#010103] to-transparent" />
        )}
        {!edges.end && (
          <div className="pointer-events-none absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#010103] to-transparent" />
        )}

        {!edges.start && (
          <button className={`${arrow} -left-3`} onClick={() => scroll(-1)} aria-label="Previous screens">
            <ChevronLeft size={18} />
          </button>
        )}
        {!edges.end && (
          <button className={`${arrow} -right-3`} onClick={() => scroll(1)} aria-label="More screens">
            <ChevronRight size={18} />
          </button>
        )}
      </div>

      <AnimatePresence>
        {open !== null && (
          <Lightbox
            screens={screens}
            index={open}
            isMobile={isMobile}
            onClose={close}
            onStep={step}
          />
        )}
      </AnimatePresence>
    </>
  );
};

export default ScreenGallery;
