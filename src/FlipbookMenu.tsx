import React, { forwardRef, useCallback, useRef } from 'react';
// @ts-ignore
import HTMLFlipBook from 'react-pageflip';
import { motion, AnimatePresence } from 'motion/react';
import { X, ChevronLeft, ChevronRight, Maximize2 } from 'lucide-react';

const MENU_PAGES = [
  '/images/menunk.png',
  '/images/menunk.png',
];

const Page = forwardRef((props: any, ref: any) => {
  return (
    <div className="bg-white shadow-2xl relative" ref={ref}>
      <div className="absolute inset-0 bg-black/5 pointer-events-none" />
      <img
        src={props.src}
        alt="Menu Page"
        className="w-full h-full object-cover select-none"
      />
      {/* Page number or decoration */}
      <div className="absolute bottom-4 right-4 text-[10px] text-black/20 font-serif lowercase tracking-widest">
        {props.number}
      </div>
    </div>
  );
});

interface FlipbookMenuProps {
  // No props needed for now if it's always open
}

export default function FlipbookMenu({ }: FlipbookMenuProps) {
  const bookRef = useRef<any>(null);

  const nextPath = useCallback(() => {
    bookRef.current?.pageFlip()?.flipNext();
  }, []);

  const prevPath = useCallback(() => {
    bookRef.current?.pageFlip()?.flipPrev();
  }, []);

  return (
    <div className="relative w-full py-12 flex flex-col items-center justify-center bg-brand-light">
      {/* Flipbook Container */}
      <div className="relative w-full max-w-5xl aspect-[1.414/1] md:aspect-[2/1.414] lg:aspect-[2/1.414] flex items-center justify-center overflow-hidden">
        <HTMLFlipBook
          width={550}
          height={777}
          size="stretch"
          minWidth={280}
          maxWidth={1000}
          minHeight={400}
          maxHeight={1533}
          maxShadowOpacity={0.3}
          showCover={true}
          mobileScrollSupport={true}
          ref={bookRef}
          className="mx-auto shadow-2xl"
          usePortrait={true}
          startPage={0}
          drawShadow={true}
          flippingTime={1000}
          useMouseEvents={true}
          clickEventForward={true}
        >
          {MENU_PAGES.map((src, i) => (
            <Page key={i} src={src} number={i + 1} />
          ))}
        </HTMLFlipBook>

        {/* Navigation Buttons (Desktop) */}
        <div className="hidden md:block">
          <button
            onClick={prevPath}
            className="absolute left-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-brand-primary text-black hover:text-white rounded-full flex items-center justify-center transition-all border border-black/5 z-[20] shadow-lg"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>
          <button
            onClick={nextPath}
            className="absolute right-0 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/80 hover:bg-brand-primary text-black hover:text-white rounded-full flex items-center justify-center transition-all border border-black/5 z-[20] shadow-lg"
          >
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>
      </div>

      {/* Navigation & Hint */}
      <div className="mt-12 flex flex-col items-center gap-4">
        <div className="flex gap-4 md:hidden">
          <button
            onClick={prevPath}
            className="px-6 py-2 border border-black/10 rounded-full text-[10px] uppercase tracking-widest font-bold"
          >
            Kembali
          </button>
          <button
            onClick={nextPath}
            className="px-6 py-2 bg-brand-primary text-white rounded-full text-[10px] uppercase tracking-widest font-bold"
          >
            Lanjut
          </button>
        </div>

        <p className="text-black/30 text-[10px] uppercase tracking-[0.4em] font-medium text-center">
          {window.innerWidth < 768 ? 'Ketuk untuk membalik halaman' : 'Klik atau seret sudut untuk melihat menu'}
        </p>
      </div>
    </div>
  );
}
