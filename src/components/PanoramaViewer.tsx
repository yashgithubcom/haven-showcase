import { useState, useRef, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import panoramaImage from "@/assets/panorama-360.jpg";

interface PanoramaViewerProps {
  flatTypes: string[];
}

const PanoramaViewer = ({ flatTypes }: PanoramaViewerProps) => {
  const [activeType, setActiveType] = useState(0);
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [bgPosition, setBgPosition] = useState(0);
  const animFrameRef = useRef<number>(0);

  // Auto-pan effect
  useEffect(() => {
    let cancelled = false;
    const animate = () => {
      if (!isDragging && !cancelled) {
        setBgPosition((prev) => (prev + 0.05) % 100);
      }
      if (!cancelled) {
        animFrameRef.current = requestAnimationFrame(animate);
      }
    };
    animFrameRef.current = requestAnimationFrame(animate);
    return () => {
      cancelled = true;
      cancelAnimationFrame(animFrameRef.current);
    };
  }, [isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setStartX(e.clientX);
    setScrollLeft(bgPosition);
  }, [bgPosition]);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    if (!isDragging || !containerRef.current) return;
    const dx = e.clientX - startX;
    const containerWidth = containerRef.current.offsetWidth;
    const newPos = scrollLeft - (dx / containerWidth) * 50;
    setBgPosition(((newPos % 100) + 100) % 100);
  }, [isDragging, startX, scrollLeft]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    setIsDragging(true);
    setStartX(e.touches[0].clientX);
    setScrollLeft(bgPosition);
  }, [bgPosition]);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    if (!isDragging || !containerRef.current) return;
    const dx = e.touches[0].clientX - startX;
    const containerWidth = containerRef.current.offsetWidth;
    const newPos = scrollLeft - (dx / containerWidth) * 50;
    setBgPosition(((newPos % 100) + 100) % 100);
  }, [isDragging, startX, scrollLeft]);

  return (
    <div>
      {/* Flat Type Toggle */}
      <div className="flex flex-wrap gap-3 mb-6">
        {flatTypes.map((type, i) => (
          <button
            key={type}
            onClick={() => setActiveType(i)}
            className={`px-6 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${
              i === activeType
                ? "bg-primary text-primary-foreground shadow-lg"
                : "bg-secondary text-secondary-foreground hover:bg-secondary/80"
            }`}
          >
            {type}
          </button>
        ))}
      </div>

      {/* 360 Viewer */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5 }}
        ref={containerRef}
        className="relative rounded-2xl overflow-hidden aspect-[16/9] cursor-grab active:cursor-grabbing select-none"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleMouseUp}
        style={{
          backgroundImage: `url(${panoramaImage})`,
          backgroundSize: "200% 100%",
          backgroundPosition: `${bgPosition}% 50%`,
          backgroundRepeat: "repeat-x",
        }}
      >
        {/* Overlay with instructions */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: 0 }}
            transition={{ delay: 3, duration: 1 }}
            className="bg-foreground/60 backdrop-blur-sm px-6 py-3 rounded-full text-primary-foreground text-sm font-medium"
          >
            👆 Drag to explore 360° view — {flatTypes[activeType]}
          </motion.div>
        </div>

        {/* 360 Badge */}
        <div className="absolute top-4 left-4 bg-foreground/60 backdrop-blur-sm px-3 py-1.5 rounded-full text-primary-foreground text-xs font-semibold flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-gold animate-pulse" />
          360° View
        </div>
      </motion.div>
    </div>
  );
};

export default PanoramaViewer;
