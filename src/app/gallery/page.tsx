'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import { MEMORIES } from '@/data/mockData';
import { FaChevronLeft, FaChevronRight, FaCamera, FaHeart, FaStar } from 'react-icons/fa';
import Image from 'next/image';

export default function GalleryPage() {
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => {
    setCurrentIndex((prev) => (prev + 1) % MEMORIES.length);
  };

  const prev = () => {
    setCurrentIndex((prev) => (prev - 1 + MEMORIES.length) % MEMORIES.length);
  };

  const currentMemory = MEMORIES[currentIndex];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] via-[#D4C4B0] to-[#C7B7A3] pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Floating decorations */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(8)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#C73659]/15"
              initial={{ 
                x: Math.random() * 100 + '%', 
                y: '100%',
                rotate: 0
              }}
              animate={{ 
                y: '-10%',
                rotate: 360
              }}
              transition={{ 
                duration: 20 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: 'linear'
              }}
              style={{ left: `${Math.random() * 100}%` }}
            >
              {i % 2 === 0 ? (
                <FaHeart className="text-2xl md:text-3xl" style={{ imageRendering: 'pixelated' }} />
              ) : (
                <FaStar className="text-2xl md:text-3xl" style={{ imageRendering: 'pixelated' }} />
              )}
            </motion.div>
          ))}
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <FaCamera className="text-5xl text-[#561C24] mx-auto" style={{ imageRendering: 'pixelated' }} />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#561C24] to-[#C73659] bg-clip-text text-transparent mb-2">
              Our Memories
            </h1>
            <p className="text-[#6D2932]">Moments we've captured together 💕</p>
          </motion.div>

          <div className="relative">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentIndex}
                initial={{ opacity: 0, x: 100 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -100 }}
                transition={{ duration: 0.3 }}
                className="bg-[#F5EFE6] rounded-2xl shadow-2xl overflow-hidden border-4 border-[#6D2932]/20"
              >
                {/* Image Container */}
                <div className="aspect-video bg-gradient-to-br from-[#E8D8C4] to-[#C7B7A3] flex items-center justify-center relative overflow-hidden">
                  {currentMemory.image.startsWith('/images/') ? (
                    <Image
                      src={currentMemory.image}
                      alt={currentMemory.caption}
                      fill
                      className="object-cover"
                    />
                  ) : (
                    <div className="text-center p-8">
                      <FaCamera className="text-6xl text-[#6D2932]/40 mx-auto mb-4" style={{ imageRendering: 'pixelated' }} />
                      <p className="text-[#6D2932]/60">
                        {currentMemory.image}
                        <br />
                        <span className="text-sm">(Ganti dengan foto asli)</span>
                      </p>
                    </div>
                  )}
                  
                  {/* Photo frame overlay */}
                  <div className="absolute inset-0 border-8 border-[#F5EFE6]/50 pointer-events-none"></div>
                </div>
                
                {/* Caption */}
                <div className="p-8 relative">
                  {/* Decorative corner */}
                  <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-[#C73659]/30"></div>
                  <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-[#C73659]/30"></div>
                  
                  <motion.div
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2 }}
                  >
                    <p className="text-xl text-[#561C24] mb-4 font-medium">{currentMemory.caption}</p>
                    <div className="flex items-center gap-2 text-[#6D2932]/70">
                      <FaHeart className="text-[#C73659]" style={{ imageRendering: 'pixelated' }} />
                      <p className="text-sm">
                        {new Date(currentMemory.date).toLocaleDateString('id-ID', {
                          year: 'numeric',
                          month: 'long',
                          day: 'numeric'
                        })}
                      </p>
                    </div>
                  </motion.div>
                </div>
              </motion.div>
            </AnimatePresence>

            {/* Navigation Buttons */}
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={prev}
              className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-[#F5EFE6]/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-[#F5EFE6] transition-colors border-2 border-[#6D2932]/20"
            >
              <FaChevronLeft className="text-[#561C24]" style={{ imageRendering: 'pixelated' }} />
            </motion.button>
            
            <motion.button
              whileHover={{ scale: 1.1 }}
              whileTap={{ scale: 0.9 }}
              onClick={next}
              className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-[#F5EFE6]/90 backdrop-blur-sm p-4 rounded-full shadow-lg hover:bg-[#F5EFE6] transition-colors border-2 border-[#6D2932]/20"
            >
              <FaChevronRight className="text-[#561C24]" style={{ imageRendering: 'pixelated' }} />
            </motion.button>
          </div>

          {/* Indicators */}
          <div className="flex justify-center gap-2 mt-8">
            {MEMORIES.map((_, index) => (
              <motion.button
                key={index}
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => setCurrentIndex(index)}
                className={`h-3 rounded-full transition-all ${
                  index === currentIndex 
                    ? 'w-8 bg-gradient-to-r from-[#C73659] to-[#6D2932]' 
                    : 'w-3 bg-[#6D2932]/30 hover:bg-[#6D2932]/50'
                }`}
              />
            ))}
          </div>

          {/* Counter */}
          <motion.div 
            className="text-center mt-6"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
          >
            <span className="inline-flex items-center gap-2 bg-[#F5EFE6] px-4 py-2 rounded-full text-[#561C24] shadow-md border border-[#6D2932]/20">
              <FaCamera className="text-[#C73659]" style={{ imageRendering: 'pixelated' }} />
              <span className="font-medium">{currentIndex + 1}</span>
              <span className="text-[#6D2932]/50">/</span>
              <span className="text-[#6D2932]/70">{MEMORIES.length}</span>
            </span>
          </motion.div>
        </div>
      </div>
    </ProtectedRoute>
  );
}
