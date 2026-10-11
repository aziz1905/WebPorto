import React from 'react';

interface PixelStarProps {
  size?: number;
  color?: string;
  className?: string;
}

export const PixelStar: React.FC<PixelStarProps> = ({
  size = 14,
  color = '#ffc933',
  className = '',
}) => {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 14 14"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`inline-block select-none pointer-events-none pixelated ${className}`}
      style={{ shapeRendering: 'crispEdges' }}
    >
      {/* 8-Bit Pixel Star: Outline Hitam */}
      <rect x="6" y="0" width="2" height="1" fill="#000" />
      <rect x="5" y="1" width="4" height="1" fill="#000" />
      <rect x="6" y="13" width="2" height="1" fill="#000" />
      <rect x="5" y="12" width="4" height="1" fill="#000" />
      <rect x="0" y="6" width="1" height="2" fill="#000" />
      <rect x="1" y="5" width="1" height="4" fill="#000" />
      <rect x="13" y="6" width="1" height="2" fill="#000" />
      <rect x="12" y="5" width="1" height="4" fill="#000" />

      {/* Badan Bintang Utama */}
      <rect x="6" y="2" width="2" height="10" fill={color} />
      <rect x="2" y="6" width="10" height="2" fill={color} />
      <rect x="4" y="4" width="6" height="6" fill={color} />

      {/* Inti Cahaya Bintang (Kilau Putih/Terang) */}
      <rect x="5" y="5" width="4" height="4" fill="#ffffff" />
    </svg>
  );
};
