import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronLeft, ChevronRight, Maximize2, X } from 'lucide-react';

const IMAGES = [
  { url: 'https://i.imgur.com/5onemjm.png', alt: 'Depoimento de participante sobre os resultados da consagração do Jejum de Daniel' },
  { url: 'https://i.imgur.com/BziTqCR.png', alt: 'Relato de transformação e renovação espiritual durante os 21 dias' },
  { url: 'https://i.imgur.com/QSRw6yE.png', alt: 'Experiência de paz interior e resposta de oração no Jejum de Daniel' },
  { url: 'https://i.imgur.com/Uja1JZU.png', alt: 'Agradecimento e testemunho de vitória alcançada pela fé' }
];

export function TestimonialCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isZoomed, setIsZoomed] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Auto-play effect
  useEffect(() => {
    if (isPlaying && !isZoomed) {
      timerRef.current = setInterval(() => {
        handleNext();
      }, 4500);
    }
    return () => {
      if (timerRef.current) {
        clearInterval(timerRef.current);
      }
    };
  }, [isPlaying, isZoomed, currentIndex]);

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev === 0 ? IMAGES.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev === IMAGES.length - 1 ? 0 : prev + 1));
  };

  const handleDotClick = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <div 
      className="relative w-full max-w-lg mx-auto"
      onMouseEnter={() => setIsPlaying(false)}
      onMouseLeave={() => setIsPlaying(true)}
    >
      {/* Main Carousel Card Container */}
      <div className="bg-[#FFFFFF] border-2 border-[#C9A84C] rounded-[24px] p-4 sm:p-6 shadow-[0_12px_36px_rgba(201,168,76,0.15)] relative overflow-hidden flex flex-col items-center">
        
        {/* Frame decoration corners */}
        <div className="absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-[#C9A84C]/60 rounded-tl-sm pointer-events-none" />
        <div className="absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-[#C9A84C]/60 rounded-tr-sm pointer-events-none" />
        <div className="absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-[#C9A84C]/60 rounded-bl-sm pointer-events-none" />
        <div className="absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-[#C9A84C]/60 rounded-br-sm pointer-events-none" />

        {/* Carousel Image viewport */}
        <div className="relative w-full aspect-[4/3] rounded-xl overflow-hidden bg-[#FFFDF5] border border-[#E8D5A3] shadow-inner flex items-center justify-center group/item">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.4, ease: "easeInOut" }}
              className="w-full h-full p-2 flex items-center justify-center cursor-pointer"
              onClick={() => setIsZoomed(true)}
            >
              <img
                src={IMAGES[currentIndex].url}
                alt={IMAGES[currentIndex].alt}
                className="max-w-full max-h-full object-contain rounded-lg transition-transform duration-300 group-hover/item:scale-[1.02]"
                referrerPolicy="no-referrer"
              />
            </motion.div>
          </AnimatePresence>

          {/* Zoom Overlay on Hover */}
          <button 
            onClick={() => setIsZoomed(true)}
            className="absolute top-3 right-3 bg-[#1A0F00]/80 hover:bg-[#C9A84C] text-[#FFFDF5] p-2 rounded-full shadow-md transition-all opacity-0 group-hover/item:opacity-100 z-10 cursor-pointer flex items-center justify-center"
            title="Visualizar em tamanho cheio"
          >
            <Maximize2 size={16} className="stroke-[2.5]" />
          </button>
        </div>

        {/* Navigation & Controls Row */}
        <div className="w-full flex items-center justify-between mt-5 gap-4">
          
          {/* Left Arrow Button */}
          <button
            onClick={handlePrev}
            className="w-10 h-10 bg-[#FFFDF5] hover:bg-[#FFF0C8] border-2 border-[#C9A84C] text-[#2C1A00] rounded-full flex items-center justify-center shadow-sm hover:shadow transition-all cursor-pointer group shrink-0"
            aria-label="Depoimento anterior"
          >
            <ChevronLeft size={20} className="group-hover:-translate-x-0.5 transition-transform stroke-[2.5]" />
          </button>

          {/* Dots Indicator in center */}
          <div className="flex gap-2.5 justify-center items-center">
            {IMAGES.map((_, idx) => (
              <button
                key={idx}
                onClick={() => handleDotClick(idx)}
                className={`h-3 rounded-full transition-all duration-300 cursor-pointer ${
                  currentIndex === idx 
                    ? 'w-7 bg-gradient-to-r from-[#C9A84C] to-[#F5A623] shadow-sm' 
                    : 'w-3 bg-[#E8D5A3] hover:bg-[#C9A84C]'
                }`}
                aria-label={`Ir para depoimento ${idx + 1}`}
              />
            ))}
          </div>

          {/* Right Arrow Button */}
          <button
            onClick={handleNext}
            className="w-10 h-10 bg-[#FFFDF5] hover:bg-[#FFF0C8] border-2 border-[#C9A84C] text-[#2C1A00] rounded-full flex items-center justify-center shadow-sm hover:shadow transition-all cursor-pointer group shrink-0"
            aria-label="Próximo depoimento"
          >
            <ChevronRight size={20} className="group-hover:translate-x-0.5 transition-transform stroke-[2.5]" />
          </button>
        </div>

        {/* Hint text at bottom */}
        <p className="text-[10px] sm:text-xs text-[#6B4C1E] italic mt-3 font-semibold text-center select-none">
          ✦ Clique na imagem acima para ampliar o relato ✦
        </p>

      </div>

      {/* Lightbox / Zoom Modal */}
      <AnimatePresence>
        {isZoomed && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-[#1A0F00]/95 z-[9999] flex items-center justify-center p-4 sm:p-6 backdrop-blur-md"
            onClick={() => setIsZoomed(false)}
          >
            {/* Close button on top-right */}
            <button
              onClick={() => setIsZoomed(false)}
              className="absolute top-6 right-6 bg-[#FFFFFF]/10 hover:bg-[#C9A84C] text-[#FFFDF5] hover:text-[#1A0F00] p-3 rounded-full transition-all shadow-md z-[10000] cursor-pointer"
            >
              <X size={24} className="stroke-[3]" />
            </button>

            {/* Lightbox content container */}
            <motion.div
              initial={{ scale: 0.9, y: 20 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.9, y: 20 }}
              transition={{ type: "spring", damping: 25, stiffness: 300 }}
              className="relative max-w-4xl w-full max-h-[85vh] flex items-center justify-center bg-[#FFFFFF] p-3 sm:p-5 rounded-[24px] border-4 border-[#C9A84C] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <img
                src={IMAGES[currentIndex].url}
                alt={IMAGES[currentIndex].alt}
                className="max-w-full max-h-[75vh] object-contain rounded-xl"
                referrerPolicy="no-referrer"
              />
              
              {/* Image Description inside Modal */}
              <div className="absolute bottom-4 left-4 right-4 bg-[#1A0F00]/90 border border-[#C9A84C]/55 py-2.5 px-4 rounded-xl text-center shadow-lg text-[#FFFDF5] text-xs sm:text-sm font-serif italic">
                {IMAGES[currentIndex].alt}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
