import { useState, useRef, MouseEvent } from "react";
import { Search } from "lucide-react";

interface ImageZoomProps {
  src: string;
  alt: string;
  className?: string;
}

export default function ImageZoom({ src, alt, className = "" }: ImageZoomProps) {
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [magnifierPosition, setMagnifierPosition] = useState({ x: 0, y: 0 });
  const [imgSize, setImgSize] = useState({ width: 0, height: 0 });
  const imgRef = useRef<HTMLImageElement>(null);

  const magnifierSize = 400; // Taille de la loupe en pixels
  const zoomLevel = 3; // Niveau de zoom (3x)

  const handleMouseEnter = (e: MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current;
    if (!img) return;

    const { width, height } = img.getBoundingClientRect();
    setImgSize({ width, height });
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    const img = imgRef.current;
    if (!img) return;

    const { top, left, width, height } = img.getBoundingClientRect();

    // Calculer la position de la souris relative à l'image
    const x = e.clientX - left;
    const y = e.clientY - top;

    // Vérifier que la souris est bien dans l'image
    if (x < 0 || x > width || y < 0 || y > height) {
      setShowMagnifier(false);
      return;
    }

    setShowMagnifier(true);
    setMagnifierPosition({ x, y });
  };

  const handleMouseLeave = () => {
    setShowMagnifier(false);
  };

  return (
    <div 
      className="relative group cursor-crosshair overflow-visible"
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Image principale */}
      <img 
        ref={imgRef}
        src={src} 
        alt={alt} 
        className={`w-full rounded-lg border shadow-lg select-none ${className}`}
        draggable={false}
      />

      {/* Icône loupe en haut à droite */}
      <div className="absolute top-3 right-3 bg-primary text-primary-foreground p-2.5 rounded-full opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg z-10">
        <Search className="w-5 h-5" />
      </div>

      {/* Loupe magnifiante */}
      {showMagnifier && (
        <div
          style={{
            position: 'absolute',
            width: `${magnifierSize}px`,
            height: `${magnifierSize}px`,
            left: `${magnifierPosition.x - magnifierSize / 2}px`,
            top: `${magnifierPosition.y - magnifierSize / 2}px`,
            backgroundImage: `url('${src}')`,
            backgroundRepeat: 'no-repeat',
            backgroundSize: `${imgSize.width * zoomLevel}px ${imgSize.height * zoomLevel}px`,
            backgroundPositionX: `${-magnifierPosition.x * zoomLevel + magnifierSize / 2}px`,
            backgroundPositionY: `${-magnifierPosition.y * zoomLevel + magnifierSize / 2}px`,
            border: '5px solid #2272FF',
            borderRadius: '50%',
            boxShadow: '0 10px 30px rgba(0,0,0,0.5), inset 0 0 20px rgba(255,255,255,0.2)',
            pointerEvents: 'none',
            zIndex: 100,
            backgroundColor: '#ffffff',
          }}
        />
      )}
    </div>
  );
}
