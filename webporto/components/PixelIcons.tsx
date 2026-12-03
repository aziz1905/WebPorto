import React from 'react';

interface IconProps {
  size?: number;
  color?: string;
  className?: string;
}

export const PixelCoin: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="3" y="0" width="6" height="1" fill="#000" />
    <rect x="2" y="1" width="1" height="1" fill="#000" />
    <rect x="9" y="1" width="1" height="1" fill="#000" />
    <rect x="1" y="2" width="1" height="8" fill="#000" />
    <rect x="10" y="2" width="1" height="8" fill="#000" />
    <rect x="2" y="10" width="1" height="1" fill="#000" />
    <rect x="9" y="10" width="1" height="1" fill="#000" />
    <rect x="3" y="11" width="6" height="1" fill="#000" />
    <rect x="3" y="1" width="6" height="10" fill="#ffc933" />
    <rect x="2" y="2" width="8" height="8" fill="#ffc933" />
    <rect x="8" y="2" width="2" height="8" fill="#d98a00" />
    <rect x="3" y="9" width="6" height="2" fill="#d98a00" />
    <rect x="3" y="2" width="2" height="2" fill="#fff6a8" />
    <rect x="5" y="3" width="2" height="6" fill="#d98a00" />
    <rect x="5" y="3" width="1" height="5" fill="#fff6a8" />
  </svg>
);

export const PixelHeart: React.FC<IconProps> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 13 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="2" y="0" width="3" height="1" fill="#000" />
    <rect x="8" y="0" width="3" height="1" fill="#000" />
    <rect x="1" y="1" width="1" height="1" fill="#000" />
    <rect x="5" y="1" width="1" height="1" fill="#000" />
    <rect x="7" y="1" width="1" height="1" fill="#000" />
    <rect x="11" y="1" width="1" height="1" fill="#000" />
    <rect x="0" y="2" width="1" height="4" fill="#000" />
    <rect x="6" y="2" width="1" height="1" fill="#000" />
    <rect x="12" y="2" width="1" height="4" fill="#000" />
    <rect x="1" y="6" width="1" height="1" fill="#000" />
    <rect x="11" y="6" width="1" height="1" fill="#000" />
    <rect x="2" y="7" width="1" height="1" fill="#000" />
    <rect x="10" y="7" width="1" height="1" fill="#000" />
    <rect x="3" y="8" width="1" height="1" fill="#000" />
    <rect x="9" y="8" width="1" height="1" fill="#000" />
    <rect x="4" y="9" width="1" height="1" fill="#000" />
    <rect x="8" y="9" width="1" height="1" fill="#000" />
    <rect x="5" y="10" width="1" height="1" fill="#000" />
    <rect x="7" y="10" width="1" height="1" fill="#000" />
    <rect x="6" y="11" width="1" height="1" fill="#000" />
    <rect x="2" y="1" width="3" height="5" fill="#ff3b5c" />
    <rect x="8" y="1" width="3" height="5" fill="#ff3b5c" />
    <rect x="1" y="2" width="11" height="4" fill="#ff3b5c" />
    <rect x="2" y="6" width="9" height="1" fill="#ff3b5c" />
    <rect x="3" y="7" width="7" height="1" fill="#ff3b5c" />
    <rect x="4" y="8" width="5" height="1" fill="#ff3b5c" />
    <rect x="5" y="9" width="3" height="1" fill="#ff3b5c" />
    <rect x="6" y="10" width="1" height="1" fill="#ff3b5c" />
    <rect x="2" y="2" width="2" height="2" fill="#ff9eb0" />
    <rect x="2" y="2" width="1" height="1" fill="#ffffff" />
  </svg>
);

export const PixelGamepad: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="2" y="1" width="12" height="1" fill="#000" />
    <rect x="1" y="2" width="1" height="8" fill="#000" />
    <rect x="14" y="2" width="1" height="8" fill="#000" />
    <rect x="2" y="10" width="4" height="1" fill="#000" />
    <rect x="10" y="10" width="4" height="1" fill="#000" />
    <rect x="6" y="9" width="4" height="1" fill="#000" />
    <rect x="2" y="2" width="12" height="7" fill="#e2e8f0" />
    <rect x="2" y="9" width="4" height="1" fill="#cbd5e1" />
    <rect x="10" y="9" width="4" height="1" fill="#cbd5e1" />
    <rect x="4" y="4" width="1" height="3" fill="#0f172a" />
    <rect x="3" y="5" width="3" height="1" fill="#0f172a" />
    <rect x="10" y="6" width="1" height="1" fill="#ff3b5c" />
    <rect x="12" y="4" width="1" height="1" fill="#ff3b5c" />
    <rect x="7" y="6" width="2" height="1" fill="#64748b" />
  </svg>
);

export const PixelDocument: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="1" y="0" width="7" height="1" fill="#000" />
    <rect x="8" y="1" width="1" height="1" fill="#000" />
    <rect x="9" y="2" width="1" height="1" fill="#000" />
    <rect x="10" y="3" width="1" height="10" fill="#000" />
    <rect x="0" y="1" width="1" height="12" fill="#000" />
    <rect x="1" y="13" width="9" height="1" fill="#000" />
    <rect x="1" y="1" width="7" height="12" fill="#fef8e7" />
    <rect x="8" y="3" width="2" height="10" fill="#fef8e7" />
    <rect x="7" y="1" width="1" height="3" fill="#cbd5e1" />
    <rect x="7" y="3" width="3" height="1" fill="#94a3b8" />
    <rect x="3" y="5" width="5" height="1" fill="#1e293b" />
    <rect x="3" y="7" width="5" height="1" fill="#1e293b" />
    <rect x="3" y="9" width="4" height="1" fill="#1e293b" />
  </svg>
);

export const PixelTrophy: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="3" y="1" width="8" height="1" fill="#000" />
    <rect x="1" y="2" width="2" height="4" fill="#000" />
    <rect x="11" y="2" width="2" height="4" fill="#000" />
    <rect x="3" y="2" width="8" height="6" fill="#ffc933" />
    <rect x="4" y="8" width="6" height="1" fill="#d98a00" />
    <rect x="6" y="9" width="2" height="2" fill="#d98a00" />
    <rect x="4" y="11" width="6" height="2" fill="#000" />
    <rect x="5" y="11" width="4" height="1" fill="#ffc933" />
    <rect x="2" y="3" width="1" height="2" fill="#ffc933" />
    <rect x="11" y="3" width="1" height="2" fill="#ffc933" />
    <rect x="4" y="3" width="2" height="3" fill="#fff6a8" />
  </svg>
);

export const PixelSunIcon: React.FC<IconProps> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="3" y="3" width="6" height="6" fill="#ffc933" />
    <rect x="4" y="4" width="2" height="2" fill="#fff6a8" />
    <rect x="5" y="0" width="2" height="2" fill="#ffc933" />
    <rect x="5" y="10" width="2" height="2" fill="#ffc933" />
    <rect x="0" y="5" width="2" height="2" fill="#ffc933" />
    <rect x="10" y="5" width="2" height="2" fill="#ffc933" />
    <rect x="1" y="1" width="1" height="1" fill="#ffc933" />
    <rect x="10" y="1" width="1" height="1" fill="#ffc933" />
    <rect x="1" y="10" width="1" height="1" fill="#ffc933" />
    <rect x="10" y="10" width="1" height="1" fill="#ffc933" />
  </svg>
);

export const PixelMoonIcon: React.FC<IconProps> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="4" y="1" width="4" height="1" fill="#fef8e7" />
    <rect x="2" y="2" width="4" height="2" fill="#fef8e7" />
    <rect x="1" y="4" width="3" height="4" fill="#fef8e7" />
    <rect x="2" y="8" width="4" height="2" fill="#fef8e7" />
    <rect x="4" y="10" width="5" height="1" fill="#fef8e7" />
    <rect x="7" y="9" width="3" height="1" fill="#fef8e7" />
    <rect x="9" y="7" width="2" height="2" fill="#fef8e7" />
    <rect x="3" y="4" width="1" height="2" fill="#d8ceaf" />
  </svg>
);

export const PixelSpeaker: React.FC<IconProps & { muted?: boolean }> = ({
  size = 14,
  muted = false,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="1" y="4" width="3" height="4" fill="#ffc933" />
    <rect x="4" y="3" width="1" height="6" fill="#ffc933" />
    <rect x="5" y="2" width="1" height="8" fill="#ffc933" />
    <rect x="6" y="1" width="1" height="10" fill="#ffc933" />
    {muted ? (
      <>
        <rect x="9" y="4" width="1" height="1" fill="#ff3b5c" />
        <rect x="10" y="5" width="1" height="2" fill="#ff3b5c" />
        <rect x="11" y="4" width="1" height="1" fill="#ff3b5c" />
        <rect x="9" y="7" width="1" height="1" fill="#ff3b5c" />
        <rect x="11" y="7" width="1" height="1" fill="#ff3b5c" />
      </>
    ) : (
      <>
        <rect x="9" y="4" width="1" height="4" fill="#5bf08a" />
        <rect x="11" y="2" width="1" height="8" fill="#5bf08a" />
      </>
    )}
  </svg>
);

export const PixelTVIcon: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="4" y="1" width="1" height="2" fill="#000" />
    <rect x="9" y="1" width="1" height="2" fill="#000" />
    <rect x="5" y="3" width="1" height="1" fill="#000" />
    <rect x="8" y="3" width="1" height="1" fill="#000" />
    <rect x="1" y="4" width="12" height="8" fill="#000" />
    <rect x="2" y="5" width="10" height="6" fill="#ffc933" />
    <rect x="3" y="6" width="6" height="4" fill="#0f172a" />
    <rect x="4" y="7" width="2" height="2" fill="#5bf08a" />
    <rect x="10" y="6" width="1" height="1" fill="#000" />
    <rect x="10" y="8" width="1" height="1" fill="#ff3b5c" />
    <rect x="3" y="12" width="2" height="2" fill="#000" />
    <rect x="9" y="12" width="2" height="2" fill="#000" />
  </svg>
);

export const PixelMail: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 10"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="0" y="0" width="14" height="10" fill="#000" />
    <rect x="1" y="1" width="12" height="8" fill="#fef8e7" />
    <rect x="2" y="2" width="2" height="1" fill="#000" />
    <rect x="10" y="2" width="2" height="1" fill="#000" />
    <rect x="4" y="3" width="2" height="1" fill="#000" />
    <rect x="8" y="3" width="2" height="1" fill="#000" />
    <rect x="6" y="4" width="2" height="1" fill="#000" />
  </svg>
);

export const PixelFlag: React.FC<IconProps> = ({ size = 14, color = '#ffc933', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="2" y="1" width="2" height="12" fill="#000" />
    <rect x="2" y="1" width="1" height="12" fill="#cbd5e1" />
    <rect x="4" y="1" width="7" height="6" fill="#000" />
    <rect x="4" y="2" width="6" height="4" fill={color} />
    <rect x="1" y="12" width="4" height="2" fill="#000" />
  </svg>
);

export const PixelCode: React.FC<IconProps> = ({ size = 16, color = '#5bf08a', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="3" y="3" width="1" height="2" fill={color} />
    <rect x="2" y="5" width="1" height="2" fill={color} />
    <rect x="3" y="7" width="1" height="2" fill={color} />
    <rect x="7" y="2" width="1" height="2" fill="#fff" />
    <rect x="6" y="4" width="1" height="4" fill="#fff" />
    <rect x="5" y="8" width="1" height="2" fill="#fff" />
    <rect x="10" y="3" width="1" height="2" fill={color} />
    <rect x="11" y="5" width="1" height="2" fill={color} />
    <rect x="10" y="7" width="1" height="2" fill={color} />
  </svg>
);

export const PixelChip: React.FC<IconProps> = ({ size = 16, color = '#4ee2ec', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="4" y="0" width="2" height="2" fill="#cbd5e1" />
    <rect x="8" y="0" width="2" height="2" fill="#cbd5e1" />
    <rect x="4" y="12" width="2" height="2" fill="#cbd5e1" />
    <rect x="8" y="12" width="2" height="2" fill="#cbd5e1" />
    <rect x="0" y="4" width="2" height="2" fill="#cbd5e1" />
    <rect x="0" y="8" width="2" height="2" fill="#cbd5e1" />
    <rect x="12" y="4" width="2" height="2" fill="#cbd5e1" />
    <rect x="12" y="8" width="2" height="2" fill="#cbd5e1" />
    <rect x="2" y="2" width="10" height="10" fill="#000" />
    <rect x="3" y="3" width="8" height="8" fill="#1e293b" />
    <rect x="5" y="5" width="4" height="4" fill={color} />
  </svg>
);

export const PixelPalette: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="2" y="1" width="10" height="12" fill="#000" />
    <rect x="3" y="2" width="8" height="10" fill="#f5d0a9" />
    <rect x="4" y="3" width="2" height="2" fill="#ff3b5c" />
    <rect x="8" y="3" width="2" height="2" fill="#4ee2ec" />
    <rect x="4" y="7" width="2" height="2" fill="#ffc933" />
    <rect x="8" y="8" width="2" height="2" fill="#5bf08a" />
  </svg>
);

export const PixelBackpack: React.FC<IconProps> = ({ size = 16, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="5" y="1" width="4" height="2" fill="#000" />
    <rect x="2" y="3" width="10" height="10" fill="#000" />
    <rect x="3" y="4" width="8" height="8" fill="#d97706" />
    <rect x="4" y="5" width="6" height="3" fill="#f59e0b" />
    <rect x="6" y="7" width="2" height="2" fill="#ffc933" />
    <rect x="4" y="9" width="6" height="2" fill="#92400e" />
  </svg>
);

export const PixelFrog: React.FC<IconProps> = ({ size = 20, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 14 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    {/* Outline Mata Kodok Menonjol di Atas */}
    <rect x="2" y="1" width="3" height="1" fill="#000" />
    <rect x="9" y="1" width="3" height="1" fill="#000" />
    <rect x="1" y="2" width="1" height="3" fill="#000" />
    <rect x="5" y="2" width="1" height="2" fill="#000" />
    <rect x="8" y="2" width="1" height="2" fill="#000" />
    <rect x="12" y="2" width="1" height="3" fill="#000" />
    {/* Bridge Kepala */}
    <rect x="6" y="4" width="2" height="1" fill="#000" />
    {/* Outline Pipi & Dagu */}
    <rect x="0" y="5" width="1" height="5" fill="#000" />
    <rect x="13" y="5" width="1" height="5" fill="#000" />
    <rect x="1" y="10" width="1" height="1" fill="#000" />
    <rect x="12" y="10" width="1" height="1" fill="#000" />
    <rect x="2" y="11" width="10" height="1" fill="#000" />

    {/* Fill Hijau Kodok */}
    <rect x="2" y="2" width="3" height="3" fill="#4ade80" />
    <rect x="9" y="2" width="3" height="3" fill="#4ade80" />
    <rect x="1" y="5" width="12" height="5" fill="#4ade80" />
    <rect x="2" y="10" width="10" height="1" fill="#22c55e" />

    {/* Bola Mata Kuning-Putih + Pupil Hitam */}
    <rect x="2" y="3" width="3" height="2" fill="#fef08a" />
    <rect x="9" y="3" width="3" height="2" fill="#fef08a" />
    <rect x="3" y="3" width="1" height="2" fill="#000" />
    <rect x="10" y="3" width="1" height="2" fill="#000" />

    {/* Pipi Pink Kecil */}
    <rect x="2" y="7" width="1" height="1" fill="#ff7aa2" />
    <rect x="11" y="7" width="1" height="1" fill="#ff7aa2" />

    {/* Mulut Lebar Khas Kodok */}
    <rect x="4" y="8" width="6" height="1" fill="#000" />
    <rect x="5" y="9" width="4" height="1" fill="#ff3b5c" />
  </svg>
);

export const PixelBunny = PixelFrog;

export const PixelCheck: React.FC<IconProps> = ({ size = 14, color = '#5bf08a', className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="1" y="6" width="2" height="2" fill={color} />
    <rect x="3" y="8" width="2" height="2" fill={color} />
    <rect x="5" y="6" width="2" height="2" fill={color} />
    <rect x="7" y="4" width="2" height="2" fill={color} />
    <rect x="9" y="2" width="2" height="2" fill={color} />
  </svg>
);

export const PixelLock: React.FC<IconProps> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 14"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="3" y="1" width="6" height="1" fill="#94a3b8" />
    <rect x="2" y="2" width="2" height="4" fill="#94a3b8" />
    <rect x="8" y="2" width="2" height="4" fill="#94a3b8" />
    <rect x="1" y="6" width="10" height="7" fill="#000" />
    <rect x="2" y="7" width="8" height="5" fill="#64748b" />
    <rect x="5" y="8" width="2" height="3" fill="#0f172a" />
  </svg>
);

export const PixelBug: React.FC<IconProps> = ({ size = 18, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 10"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="2" y="0" width="1" height="2" fill="#000" />
    <rect x="9" y="0" width="1" height="2" fill="#000" />
    <rect x="1" y="2" width="10" height="6" fill="#000" />
    <rect x="2" y="3" width="8" height="4" fill="#ff3b5c" />
    <rect x="3" y="4" width="2" height="2" fill="#fff" />
    <rect x="7" y="4" width="2" height="2" fill="#fff" />
    <rect x="4" y="4" width="1" height="2" fill="#000" />
    <rect x="8" y="4" width="1" height="2" fill="#000" />
    <rect x="0" y="5" width="1" height="3" fill="#000" />
    <rect x="11" y="5" width="1" height="3" fill="#000" />
    <rect x="2" y="8" width="2" height="2" fill="#000" />
    <rect x="8" y="8" width="2" height="2" fill="#000" />
  </svg>
);

export const PixelRocket: React.FC<IconProps> = ({ size = 14, className = '' }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="5" y="0" width="2" height="2" fill="#000" />
    <rect x="4" y="2" width="4" height="6" fill="#000" />
    <rect x="5" y="2" width="2" height="5" fill="#fef8e7" />
    <rect x="5" y="4" width="2" height="2" fill="#4ee2ec" />
    <rect x="2" y="6" width="2" height="3" fill="#ff3b5c" />
    <rect x="8" y="6" width="2" height="3" fill="#ff3b5c" />
    <rect x="5" y="8" width="2" height="3" fill="#ffc933" />
  </svg>
);

export const PixelKeycap: React.FC<{ label: string; className?: string }> = ({
  label,
  className = '',
}) => (
  <span
    className={`inline-flex items-center justify-center px-1.5 py-0.5 bg-[#fef8e7] text-black font-press text-[8px] border-2 border-black shadow-[0_2px_0_#000,inset_0_-2px_0_#cbd5e1] leading-none whitespace-nowrap ${className}`}
  >
    {label}
  </span>
);

export const PixelMusicNote: React.FC<IconProps & { active?: boolean }> = ({
  size = 13,
  active = true,
  className = '',
}) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 12 12"
    fill="none"
    className={`inline-block shrink-0 select-none pixelated ${className}`}
    style={{ shapeRendering: 'crispEdges' }}
  >
    <rect x="4" y="1" width="7" height="2" fill={active ? '#5bf08a' : '#94a3b8'} />
    <rect x="4" y="3" width="2" height="6" fill={active ? '#5bf08a' : '#94a3b8'} />
    <rect x="9" y="3" width="2" height="5" fill={active ? '#5bf08a' : '#94a3b8'} />
    <rect x="1" y="8" width="4" height="3" fill={active ? '#ffc933' : '#64748b'} />
    <rect x="7" y="7" width="4" height="3" fill={active ? '#ffc933' : '#64748b'} />
  </svg>
);
