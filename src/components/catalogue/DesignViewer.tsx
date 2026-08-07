import { useCallback, useEffect, useRef, useState } from "react";
import { MessageCircle, Minus, Plus, RotateCcw, X } from "lucide-react";
import {
  AnimatePresence,
  animate,
  motion,
  useMotionValue,
  useReducedMotion,
} from "motion/react";
import type { CatalogueItem } from "../../data/catalogue";
import { createWhatsAppEnquiryUrl } from "../../lib/catalogueEnquiry";

type DesignViewerProps = {
  item: CatalogueItem | null;
  onClose: () => void;
};

export function DesignViewer({ item, onClose }: DesignViewerProps) {
  const [zoom, setZoom] = useState(1);
  const [dragBounds, setDragBounds] = useState({
    left: 0,
    right: 0,
    top: 0,
    bottom: 0,
  });
  const reduced = useReducedMotion();
  const imageAreaRef = useRef<HTMLDivElement>(null);
  const imageRef = useRef<HTMLImageElement>(null);
  const imageX = useMotionValue(0);
  const imageY = useMotionValue(0);

  const updateDragBounds = useCallback(() => {
    const area = imageAreaRef.current;
    const image = imageRef.current;
    if (!area || !image) return;
    const horizontalOverflow = Math.max(
      0,
      (image.offsetWidth * zoom - area.clientWidth) / 2,
    );
    const verticalOverflow = Math.max(
      0,
      (image.offsetHeight * zoom - area.clientHeight) / 2,
    );
    const nextBounds = {
      left: -horizontalOverflow,
      right: horizontalOverflow,
      top: -verticalOverflow,
      bottom: verticalOverflow,
    };
    setDragBounds(nextBounds);
    if (zoom === 1) {
      animate(imageX, 0, { duration: 0.25 });
      animate(imageY, 0, { duration: 0.25 });
    } else {
      imageX.set(
        Math.max(nextBounds.left, Math.min(nextBounds.right, imageX.get())),
      );
      imageY.set(
        Math.max(nextBounds.top, Math.min(nextBounds.bottom, imageY.get())),
      );
    }
  }, [imageX, imageY, zoom]);

  useEffect(() => {
    if (!item) return;
    setZoom(1);
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
      if (event.key === "+" || event.key === "=")
        setZoom((value) => Math.min(4, value + 0.25));
      if (event.key === "-") setZoom((value) => Math.max(1, value - 0.25));
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  useEffect(() => {
    if (!item) return;
    const frame = requestAnimationFrame(updateDragBounds);
    const observer = new ResizeObserver(updateDragBounds);
    if (imageAreaRef.current) observer.observe(imageAreaRef.current);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, [item, updateDragBounds]);

  const resetView = () => {
    setZoom(1);
    animate(imageX, 0, { duration: 0.25 });
    animate(imageY, 0, { duration: 0.25 });
  };

  return (
    <AnimatePresence>
      {item && (
        <div
          className="fixed inset-0 z-[80]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="design-viewer-title"
        >
          <motion.button
            aria-label="Close design viewer"
            className="absolute inset-0 h-full w-full bg-[#110b0d]/70 backdrop-blur-sm"
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <div className="absolute inset-0 grid place-items-center p-3 sm:p-6">
            <motion.section
              initial={reduced ? false : { opacity: 0, scale: 0.94, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 15 }}
              transition={{ type: "spring", stiffness: 280, damping: 28 }}
              className="relative flex h-[min(92svh,900px)] w-full max-w-[1120px] flex-col overflow-hidden rounded-[1.75rem] border border-gold/25 bg-[#1b1316] shadow-[0_35px_100px_rgba(0,0,0,.5)]"
            >
              <div className="flex h-[74px] shrink-0 items-center justify-between border-b border-white/10 px-5 sm:px-7">
                <div>
                  <p className="text-[9px] font-semibold uppercase tracking-[.22em] text-gold">
                    Design preview
                  </p>
                  <h2
                    id="design-viewer-title"
                    className="mt-1 font-serif text-xl text-[#fff8e9]"
                  >
                    {item.name}
                  </h2>
                </div>
                <button
                  autoFocus
                  onClick={onClose}
                  className="grid size-11 place-items-center rounded-full border border-white/15 text-[#fff8e9] transition hover:border-gold hover:text-gold"
                  aria-label="Close viewer"
                >
                  <X size={20} />
                </button>
              </div>

              <div
                ref={imageAreaRef}
                className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[radial-gradient(circle_at_center,#372127,#120d0f_72%)] p-5 sm:p-8"
              >
                <motion.img
                  ref={imageRef}
                  src={item.image}
                  alt={item.alt}
                  style={{ x: imageX, y: imageY }}
                  animate={{ scale: zoom }}
                  transition={{ type: "spring", stiffness: 240, damping: 25 }}
                  drag={zoom > 1}
                  dragConstraints={dragBounds}
                  dragElastic={0.04}
                  dragMomentum={false}
                  onLoad={updateDragBounds}
                  onDoubleClick={() => (zoom > 1 ? resetView() : setZoom(2))}
                  className={`max-h-full max-w-full select-none rounded-2xl object-contain shadow-2xl ${zoom > 1 ? "cursor-grab active:cursor-grabbing" : "cursor-zoom-in"}`}
                  draggable={false}
                />
                {zoom > 1 && (
                  <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="pointer-events-none absolute left-1/2 top-5 -translate-x-1/2 rounded-full border border-white/10 bg-[#171013]/75 px-3 py-1.5 text-[9px] font-semibold uppercase tracking-[.16em] text-white/65 backdrop-blur-md"
                  >
                    Drag to explore
                  </motion.p>
                )}
                <div className="absolute bottom-5 left-1/2 flex -translate-x-1/2 items-center gap-1 rounded-full border border-white/15 bg-[#171013]/90 p-1.5 text-[#fff8e9] shadow-xl backdrop-blur-md">
                  <button
                    onClick={() =>
                      setZoom((value) => Math.max(1, value - 0.25))
                    }
                    disabled={zoom <= 1}
                    className="zoom-control"
                    aria-label="Zoom out"
                  >
                    <Minus size={18} />
                  </button>
                  <span className="w-14 text-center text-xs font-semibold tabular-nums">
                    {Math.round(zoom * 100)}%
                  </span>
                  <button
                    onClick={() =>
                      setZoom((value) => Math.min(4, value + 0.25))
                    }
                    disabled={zoom >= 4}
                    className="zoom-control"
                    aria-label="Zoom in"
                  >
                    <Plus size={18} />
                  </button>
                  <button
                    onClick={resetView}
                    className="zoom-control ml-1 border-l border-white/10"
                    aria-label="Reset zoom"
                  >
                    <RotateCcw size={16} />
                  </button>
                </div>
              </div>

              <div className="shrink-0 border-t border-white/10 bg-[#21171a] p-5 sm:p-7">
                <p className="text-[10px] uppercase tracking-[.2em] text-gold/75">
                  {item.category} <span className="px-1 text-white/20">•</span>{" "}
                  {item.audience}
                </p>
                <p className="mt-2 text-sm leading-6 text-[#fff8e9]/60">
                  {item.description}
                </p>
                <a
                  href={createWhatsAppEnquiryUrl(item)}
                  aria-label={`Enquire about ${item.name} on WhatsApp`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-gold mt-5 w-full"
                >
                  <MessageCircle size={17} /> Enquire on WhatsApp
                </a>
              </div>
            </motion.section>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
