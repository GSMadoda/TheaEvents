import { useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, ChevronLeft, ChevronRight } from "lucide-react";

type GalleryImage = {
  url: string;
  label: string;
  category?: string;
};

interface GalleryLightboxProps {
  images: GalleryImage[];
  currentIndex: number | null;
  onClose: () => void;
  onNext: () => void;
  onPrev: () => void;
}

export default function GalleryLightbox({
  images,
  currentIndex,
  onClose,
  onNext,
  onPrev,
}: GalleryLightboxProps) {
  const isOpen = currentIndex !== null;
  const image = currentIndex !== null ? images[currentIndex] : null;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowRight") onNext();
      if (e.key === "ArrowLeft") onPrev();
    },
    [isOpen, onClose, onNext, onPrev]
  );

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [handleKeyDown]);

  // Prevent body scroll when open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => { document.body.style.overflow = ""; };
  }, [isOpen]);

  return (
    <AnimatePresence>
      {isOpen && image && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="fixed inset-0 z-[200] flex items-center justify-center bg-foreground/95"
          onClick={onClose}
        >
          {/* Close button */}
          <button
            onClick={onClose}
            className="absolute top-5 right-5 text-white/70 hover:text-white transition-colors cursor-pointer z-10 p-2"
            aria-label="Close"
          >
            <X className="w-7 h-7" />
          </button>

          {/* Prev */}
          <button
            onClick={(e) => { e.stopPropagation(); onPrev(); }}
            className="absolute left-4 md:left-8 text-white/70 hover:text-white transition-colors cursor-pointer z-10 p-2"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-9 h-9" />
          </button>

          {/* Image */}
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.3, ease: "easeOut" }}
            className="relative max-w-5xl max-h-[85vh] mx-16 flex flex-col items-center"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={image.url}
              alt={image.label}
              className="max-w-full max-h-[75vh] object-contain shadow-2xl"
            />
            <div className="mt-4 text-center">
              <span
                className="text-white/60 text-xs tracking-[0.3em] uppercase"
                style={{ fontFamily: "'Lato', sans-serif" }}
              >
                {image.category ?? image.label}
              </span>
              {image.label !== image.category && image.category && (
                <p className="text-white/90 text-lg font-light italic mt-1">
                  {image.label}
                </p>
              )}
            </div>
          </motion.div>

          {/* Next */}
          <button
            onClick={(e) => { e.stopPropagation(); onNext(); }}
            className="absolute right-4 md:right-8 text-white/70 hover:text-white transition-colors cursor-pointer z-10 p-2"
            aria-label="Next image"
          >
            <ChevronRight className="w-9 h-9" />
          </button>

          {/* Thumbnail strip */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 flex gap-2 px-4">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={(e) => { e.stopPropagation(); }}
                onMouseDown={(e) => { e.stopPropagation(); }}
                className={`w-10 h-10 overflow-hidden transition-all cursor-pointer border-2 ${
                  i === currentIndex
                    ? "border-white opacity-100 scale-110"
                    : "border-transparent opacity-40 hover:opacity-70"
                }`}
                aria-label={`Go to image ${i + 1}`}
              >
                <img
                  src={img.url}
                  alt={img.label}
                  className="w-full h-full object-cover"
                  onClick={(e) => { e.stopPropagation(); /* navigate handled by parent */ }}
                />
              </button>
            ))}
          </div>

          {/* Counter */}
          <div
            className="absolute top-5 left-1/2 -translate-x-1/2 text-white/50 text-xs tracking-widest"
            style={{ fontFamily: "'Lato', sans-serif" }}
          >
            {currentIndex + 1} / {images.length}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
