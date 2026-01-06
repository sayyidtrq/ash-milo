'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { REASONS } from '@/data/mockData';
import { FaHeart, FaStar } from 'react-icons/fa';

export default function ReasonsPage() {
  const [revealedReasons, setRevealedReasons] = useState<number[]>([]);
  const router = useRouter();

  const toggleReason = (id: number) => {
    if (revealedReasons.includes(id)) {
      setRevealedReasons(revealedReasons.filter(r => r !== id));
    } else {
      setRevealedReasons([...revealedReasons, id]);
    }
  };

  const allRevealed = revealedReasons.length === REASONS.length;

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] via-[#D4C4B0] to-[#C7B7A3] pt-24 pb-12 px-4 relative overflow-hidden">
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(10)].map((_, i) => (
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
                duration: 18 + Math.random() * 10,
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
              animate={{ scale: [1, 1.1, 1] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <FaHeart className="text-5xl text-[#561C24] mx-auto" style={{ imageRendering: 'pixelated' }} />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#561C24] to-[#C73659] bg-clip-text text-transparent mb-4">
              Why You?
            </h1>
            <p className="text-[#6D2932]">
              Klik setiap card untuk reveal alasannya... 💕
            </p>
          </motion.div>

          {/* Progress indicator */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex justify-center mb-8"
          >
            <div className="bg-[#F5EFE6] px-6 py-3 rounded-full shadow-md border border-[#6D2932]/20">
              <div className="flex items-center gap-2">
                <FaStar className="text-[#C73659]" style={{ imageRendering: 'pixelated' }} />
                <span className="text-[#561C24] font-medium">
                  {revealedReasons.length} / {REASONS.length} revealed
                </span>
              </div>
            </div>
          </motion.div>

          <div className="grid md:grid-cols-2 gap-6 mb-12">
            {REASONS.map((reason, index) => {
              const isRevealed = revealedReasons.includes(reason.id);
              
              return (
                <motion.div
                  key={reason.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.1 }}
                  whileHover={{ scale: 1.03, y: -5 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => toggleReason(reason.id)}
                  className="cursor-pointer"
                >
                  <div className={`relative h-48 rounded-2xl shadow-lg overflow-hidden transition-all duration-300 ${
                    isRevealed 
                      ? 'bg-gradient-to-br from-[#C73659] to-[#6D2932]' 
                      : 'bg-[#F5EFE6] border-2 border-[#6D2932]/20 hover:border-[#C73659]/50'
                  }`}>
                    {/* Decorative corners */}
                    <div className={`absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 ${isRevealed ? 'border-white/30' : 'border-[#C73659]/30'} rounded-tl-2xl`}></div>
                    <div className={`absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 ${isRevealed ? 'border-white/30' : 'border-[#C73659]/30'} rounded-br-2xl`}></div>
                    
                    {!isRevealed ? (
                      <div className="h-full flex items-center justify-center">
                        <div className="text-center">
                          <motion.div
                            animate={{ scale: [1, 1.2, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity, delay: index * 0.2 }}
                          >
                            <FaHeart className="text-5xl text-[#6D2932]/30 mx-auto mb-4" style={{ imageRendering: 'pixelated' }} />
                          </motion.div>
                          <p className="text-[#6D2932]/60 font-medium">Klik untuk reveal</p>
                          <p className="text-[#6D2932]/40 text-sm mt-1">#{index + 1}</p>
                        </div>
                      </div>
                    ) : (
                      <motion.div
                        initial={{ opacity: 0, rotateY: 90 }}
                        animate={{ opacity: 1, rotateY: 0 }}
                        transition={{ duration: 0.3 }}
                        className="h-full flex flex-col items-center justify-center p-6 text-white text-center relative"
                      >
                        <div className="text-4xl mb-4">{reason.emoji}</div>
                        <p className="text-lg font-medium leading-relaxed">{reason.text}</p>
                        <p className="text-white/50 text-xs mt-3">Klik untuk tutup</p>
                      </motion.div>
                    )}
                  </div>
                </motion.div>
              );
            })}
          </div>

          {allRevealed && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.05, 1] }}
                transition={{ duration: 2, repeat: Infinity }}
                className="bg-[#F5EFE6] p-8 rounded-2xl shadow-xl border-2 border-[#6D2932]/20 mb-8 max-w-lg mx-auto"
              >
                <FaHeart className="text-4xl text-[#C73659] mx-auto mb-4" style={{ imageRendering: 'pixelated' }} />
                <p className="text-xl text-[#561C24] font-medium">
                  Dan masih banyak lagi alasan lainnya... ❤️
                </p>
              </motion.div>
              
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={() => router.push('/question')}
                className="bg-gradient-to-r from-[#C73659] to-[#6D2932] text-white px-10 py-4 rounded-full font-bold text-lg shadow-xl hover:shadow-2xl transition-all"
              >
                Lanjut ke The Question 💖
              </motion.button>
            </motion.div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
