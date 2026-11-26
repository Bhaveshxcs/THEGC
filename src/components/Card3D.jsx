import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';

export default function Card3D({ children, className = '', maxTilt = 12, depth = 20, glow = true }) {
  const [coords, setCoords] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);
  const cardRef = useRef(null);

  const handleMouseMove = (e) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width;
    const y = (e.clientY - rect.top) / rect.height;

    // Normalised between -1 and 1
    const tiltX = (y - 0.5) * -maxTilt;
    const tiltY = (x - 0.5) * maxTilt;

    setCoords({ x: tiltY, y: tiltX, px: x * 100, py: y * 100 });
  };

  const handleMouseEnter = () => {
    setIsHovered(true);
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    setCoords({ x: 0, y: 0, px: 50, py: 50 });
  };

  return (
    <div
      style={{ perspective: 1200 }}
      className="inline-block w-full"
    >
      <motion.div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        animate={{
          rotateX: isHovered ? coords.y : 0,
          rotateY: isHovered ? coords.x : 0,
          scale: isHovered ? 1.02 : 1,
        }}
        transition={{
          type: 'spring',
          stiffness: 260,
          damping: 20,
        }}
        style={{
          transformStyle: 'preserve-3d',
        }}
        className={`relative ${className}`}
      >
        {/* Dynamic 3D Specular Sheen Glow */}
        {glow && isHovered && (
          <div
            className="pointer-events-none absolute inset-0 rounded-[inherit] transition-opacity duration-300 z-30"
            style={{
              background: `radial-gradient(circle 280px at ${coords.px}% ${coords.py}%, rgba(255,255,255,0.12), transparent 70%)`,
              mixBlendMode: 'overlay',
            }}
          />
        )}

        <div style={{ transform: `translateZ(${isHovered ? depth : 0}px)`, transformStyle: 'preserve-3d' }}>
          {children}
        </div>
      </motion.div>
    </div>
  );
}
