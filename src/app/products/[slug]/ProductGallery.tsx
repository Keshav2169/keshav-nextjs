'use client';
import { useState } from 'react';
import Image from 'next/image';
import { getCategoryIcon } from '@/components/ui/CategoryIcon';

export function ProductGallery({ images, title, category }: {
  images: string[];
  title: string;
  category: string;
}) {
  const [activeImg, setActiveImg] = useState(0);
  const [imgErr, setImgErr] = useState(false);
  const activeImage = images?.[activeImg];

  return (
    <>
      <div className="w-full aspect-square bg-slate-50 rounded-2xl border border-slate-100 flex items-center justify-center relative overflow-hidden mb-6 shadow-inner"
        role="img" aria-label={`Product image of ${title}`}>
        {activeImage && !imgErr ? (
          <Image src={`/${activeImage}`} alt={`${title} view ${activeImg + 1}`}
            fill className="object-contain p-8 mix-blend-multiply"
            sizes="(max-width: 768px) 100vw, 500px"
            onError={() => setImgErr(true)} />
        ) : (
          <div className="flex flex-col items-center justify-center opacity-30" aria-hidden="true">
            {getCategoryIcon(category)}
            <span className="mt-6 font-bold text-slate-500 uppercase tracking-widest text-sm">Image Pending</span>
          </div>
        )}
      </div>

      {images?.length > 1 && (
        <div className="flex gap-4 w-full overflow-x-auto pb-4 px-2 scrollbar-hide" role="list" aria-label="Product thumbnails">
          {images.map((img, idx) => (
            <button key={idx} role="listitem"
              onClick={() => { setActiveImg(idx); setImgErr(false); }}
              aria-label={`View image ${idx + 1}`} aria-pressed={activeImg === idx}
              className={`shrink-0 w-20 h-20 bg-white rounded-xl border-2 overflow-hidden transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 ${activeImg === idx ? 'border-blue-600 shadow-lg scale-105' : 'border-slate-200 hover:border-blue-400 opacity-70 hover:opacity-100'}`}>
              <Image src={`/${img}`} alt="" width={80} height={80}
                className="w-full h-full object-cover p-2 mix-blend-multiply"
                onError={(e) => { (e.target as HTMLElement).closest('button')!.style.display = 'none'; }} />
            </button>
          ))}
        </div>
      )}
    </>
  );
}
