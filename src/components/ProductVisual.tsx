import React, { useState } from 'react';
import { CakeSlice } from 'lucide-react';
import { Product } from '../types/bakery';

interface ProductVisualProps {
  name: string;
  imageUrl?: string;
  svgVariant?: Product['svgVariant'];
  className?: string;
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  name,
  imageUrl,
  svgVariant,
  className = '',
}) => {
  const [imageError, setImageError] = useState(false);

  if (imageUrl && !imageError) {
    return (
      <div className={`relative overflow-hidden bg-[#EFECE6] ${className}`}>
        <img
          src={imageUrl}
          alt={name}
          referrerPolicy="no-referrer"
          onError={() => setImageError(true)}
          className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  // Bespoke SVG illustrations for items 7–9 and clean fallback
  if (svgVariant === 'matcha-crepe') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#ECEFE8] ${className}`}
        aria-label={name}
      >
        <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
          <rect width="320" height="240" fill="#ECEFE8" />
          <ellipse cx="160" cy="186" rx="96" ry="18" fill="#DEDBD2" />
          <ellipse cx="160" cy="181" rx="88" ry="15" fill="#FAF9F5" stroke="#D5D0C5" strokeWidth="1.5" />
          {/* Mille crepe slice */}
          <path d="M96 168 L224 168 L208 98 L112 98 Z" fill="#E9DEC8" />
          <path d="M100 156 L220 156" stroke="#4D6B42" strokeWidth="4" />
          <path d="M103 145 L217 145" stroke="#F8F5EE" strokeWidth="3.5" />
          <path d="M105 134 L215 134" stroke="#4D6B42" strokeWidth="4" />
          <path d="M107 123 L213 123" stroke="#F8F5EE" strokeWidth="3.5" />
          <path d="M109 112 L211 112" stroke="#4D6B42" strokeWidth="4" />
          <path d="M112 98 Q160 88 208 98 L208 104 Q160 95 112 104 Z" fill="#3D5A34" />
          {/* Matcha dusting dots */}
          <circle cx="145" cy="94" r="2" fill="#2F4927" />
          <circle cx="162" cy="91" r="2.5" fill="#2F4927" />
          <circle cx="176" cy="95" r="1.8" fill="#2F4927" />
          {/* Tea leaf accent */}
          <path d="M158 92 C164 74, 182 70, 186 78 C182 88, 168 92, 158 92 Z" fill="#5A7D4C" />
          <text x="160" y="218" textAnchor="middle" fill="#4B5546" fontSize="11" fontFamily="serif">
            UJI MATCHA MILLE CREPE
          </text>
        </svg>
      </div>
    );
  }

  if (svgVariant === 'thai-tea-chiffon') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F5EDE4] ${className}`}
        aria-label={name}
      >
        <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
          <rect width="320" height="240" fill="#F5EDE4" />
          <ellipse cx="160" cy="186" rx="92" ry="16" fill="#E3D6C7" />
          <ellipse cx="160" cy="181" rx="84" ry="14" fill="#FCFBF8" stroke="#D9CBBB" strokeWidth="1.5" />
          {/* Chiffon base */}
          <path d="M104 172 L216 172 L206 106 L114 106 Z" fill="#D57D42" />
          <path d="M109 144 L211 144" stroke="#F8E7D2" strokeWidth="6" />
          {/* Flowing Thai Tea glaze */}
          <path
            d="M114 106 C114 94, 206 94, 206 106 C206 122, 194 128, 188 118 C182 108, 174 134, 166 122 C158 110, 148 132, 140 118 C132 106, 122 126, 114 106 Z"
            fill="#C06024"
          />
          {/* Brown sugar pearls */}
          <circle cx="144" cy="98" r="5" fill="#3B2316" />
          <circle cx="156" cy="95" r="5.5" fill="#2A170E" />
          <circle cx="168" cy="99" r="5" fill="#3B2316" />
          <circle cx="177" cy="94" r="4.5" fill="#4A2D1D" />
          <circle cx="154" cy="93" r="1.5" fill="#8C6B58" />
          <text x="160" y="218" textAnchor="middle" fill="#6E4B35" fontSize="11" fontFamily="serif">
            THAI TEA CHIFFON &amp; PEARLS
          </text>
        </svg>
      </div>
    );
  }

  if (svgVariant === 'brioche-cookie') {
    return (
      <div
        className={`relative flex items-center justify-center overflow-hidden bg-[#F2EFE9] ${className}`}
        aria-label={name}
      >
        <svg viewBox="0 0 320 240" className="h-full w-full" fill="none">
          <rect width="320" height="240" fill="#F2EFE9" />
          <rect x="64" y="158" width="192" height="14" rx="4" fill="#DFD4C4" />
          {/* Brioche loaf */}
          <path
            d="M78 158 L78 118 C78 96, 108 92, 122 106 C132 88, 164 88, 174 106 C188 92, 214 98, 214 122 L214 158 Z"
            fill="#D89A4B"
            stroke="#B4782E"
            strokeWidth="1.5"
          />
          <path d="M122 106 L122 158" stroke="#F3D8A8" strokeWidth="2" opacity="0.7" />
          <path d="M174 106 L174 158" stroke="#F3D8A8" strokeWidth="2" opacity="0.7" />
          {/* Soft cookie in foreground */}
          <circle cx="218" cy="148" r="28" fill="#C98A55" stroke="#A66A38" strokeWidth="1.5" />
          <circle cx="208" cy="142" r="4" fill="#3B2114" />
          <circle cx="224" cy="138" r="3.5" fill="#3B2114" />
          <circle cx="219" cy="155" r="4.5" fill="#3B2114" />
          <circle cx="232" cy="151" r="3" fill="#3B2114" />
          <text x="160" y="206" textAnchor="middle" fill="#685A4B" fontSize="11" fontFamily="serif">
            HOKKAIDO BRIOCHE &amp; COOKIES
          </text>
        </svg>
      </div>
    );
  }

  return (
    <div
      className={`flex flex-col items-center justify-center gap-2 bg-[#EFECE6] p-6 text-center text-[#6B645C] ${className}`}
    >
      <CakeSlice className="h-8 w-8 text-[#7A2E2E]" strokeWidth={1.5} />
      <span className="text-sm font-medium text-[#1E1B18]">{name}</span>
    </div>
  );
};
