'use client';

import { motion } from 'framer-motion';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FaHeart, FaCalendarAlt, FaStar, FaCamera, FaMapMarkerAlt } from 'react-icons/fa';

export default function TimelinePage() {
  // Timeline kosong dulu - akan diisi nanti setelah resmi pacaran!
  const timelineEvents: Array<{
    id: number;
    title: string;
    description: string;
    date: string;
    icon: React.ReactNode;
  }> = [];

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] via-[#D4C4B0] to-[#C7B7A3] pt-24 pb-12 px-4 relative overflow-hidden">
        {/* Floating pixel hearts background */}
        <div className="absolute inset-0 pointer-events-none overflow-hidden">
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute text-[#C73659]/20"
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
                duration: 15 + Math.random() * 10,
                repeat: Infinity,
                delay: Math.random() * 5,
                ease: 'linear'
              }}
              style={{ left: `${Math.random() * 100}%` }}
            >
              <FaHeart className="text-2xl md:text-4xl" style={{ imageRendering: 'pixelated' }} />
            </motion.div>
          ))}
        </div>

        <div className="container mx-auto max-w-4xl relative z-10">
          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-16"
          >
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <FaCalendarAlt className="text-5xl text-[#561C24] mx-auto" style={{ imageRendering: 'pixelated' }} />
            </motion.div>
            <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-[#561C24] to-[#C73659] bg-clip-text text-transparent mb-4">
              Our Story Timeline
            </h1>
            <p className="text-[#6D2932] text-lg">Ini Cerita Kita (abis jadian si rencananya)</p>
          </motion.div>

          {timelineEvents.length > 0 ? (
            <div className="relative">
              {/* Timeline Line */}
              <div className="absolute left-1/2 transform -translate-x-1/2 h-full w-1 bg-gradient-to-b from-[#C73659] via-[#6D2932] to-[#561C24]" />

              {timelineEvents.map((event, index) => {
                const isEven = index % 2 === 0;
                
                return (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: isEven ? -50 : 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    className={`relative flex items-center mb-12 ${
                      isEven ? 'flex-row' : 'flex-row-reverse'
                    }`}
                  >
                    <div className={`w-5/12 ${isEven ? 'text-right pr-8' : 'text-left pl-8'}`}>
                      <motion.div 
                        whileHover={{ scale: 1.02, y: -5 }}
                        className="bg-[#F5EFE6] p-6 rounded-2xl shadow-lg border-2 border-[#6D2932]/20"
                      >
                        <div className="text-3xl mb-2 text-[#C73659]">{event.icon}</div>
                        <h3 className="text-xl font-bold text-[#561C24] mb-2">{event.title}</h3>
                        <p className="text-[#6D2932] mb-2">{event.description}</p>
                        <p className="text-sm text-[#C73659] font-semibold">
                          {new Date(event.date).toLocaleDateString('id-ID', {
                            year: 'numeric',
                            month: 'long',
                            day: 'numeric'
                          })}
                        </p>
                      </motion.div>
                    </div>

                    {/* Center Circle */}
                    <motion.div 
                      whileHover={{ scale: 1.2 }}
                      className="absolute left-1/2 transform -translate-x-1/2 w-8 h-8 bg-gradient-to-br from-[#C73659] to-[#6D2932] rounded-full border-4 border-[#F5EFE6] shadow-lg z-10 flex items-center justify-center"
                    >
                      <FaHeart className="text-white text-xs" />
                    </motion.div>

                    <div className="w-5/12" />
                  </motion.div>
                );
              })}
            </div>
          ) : (
            /* Empty State - Timeline belum ada */
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-16"
            >
              {/* Decorative Frame */}
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="bg-[#F5EFE6] rounded-3xl p-8 md:p-12 shadow-2xl border-4 border-[#6D2932]/30 max-w-2xl mx-auto relative overflow-hidden"
              >
                {/* Corner decorations */}
                <div className="absolute top-0 left-0 w-20 h-20 border-t-4 border-l-4 border-[#C73659] rounded-tl-3xl"></div>
                <div className="absolute top-0 right-0 w-20 h-20 border-t-4 border-r-4 border-[#C73659] rounded-tr-3xl"></div>
                <div className="absolute bottom-0 left-0 w-20 h-20 border-b-4 border-l-4 border-[#C73659] rounded-bl-3xl"></div>
                <div className="absolute bottom-0 right-0 w-20 h-20 border-b-4 border-r-4 border-[#C73659] rounded-br-3xl"></div>

                {/* Pixel art icons */}
                <motion.div 
                  className="flex justify-center gap-6 mb-8"
                  initial={{ opacity: 0, y: -20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2 }}
                >
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0 }}
                  >
                    <FaStar className="text-4xl text-[#C73659]" style={{ imageRendering: 'pixelated' }} />
                  </motion.div>
                  <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 1.5, repeat: Infinity }}
                  >
                    <FaHeart className="text-5xl text-[#561C24]" style={{ imageRendering: 'pixelated' }} />
                  </motion.div>
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
                  >
                    <FaStar className="text-4xl text-[#C73659]" style={{ imageRendering: 'pixelated' }} />
                  </motion.div>
                </motion.div>

                <motion.h2
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3 }}
                  className="text-3xl md:text-4xl font-bold text-[#561C24] mb-4"
                >
                  Coming Soon... 💕
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.4 }}
                  className="text-lg text-[#6D2932] mb-6 leading-relaxed"
                >
                  Timeline kita akan mulai terisi setelah kita resmi pacaran!
                </motion.p>

                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.5 }}
                  className="flex justify-center gap-4 flex-wrap text-[#6D2932]/70"
                >
                  <div className="flex items-center gap-2">
                    <FaCamera className="text-xl" style={{ imageRendering: 'pixelated' }} />
                    <span className="text-sm">First Date</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaMapMarkerAlt className="text-xl" style={{ imageRendering: 'pixelated' }} />
                    <span className="text-sm">Adventures</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <FaHeart className="text-xl" style={{ imageRendering: 'pixelated' }} />
                    <span className="text-sm">Memories</span>
                  </div>
                </motion.div>

                {/* Animated dots */}
                <motion.div
                  className="flex justify-center gap-2 mt-8"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                >
                  {[0, 1, 2].map((i) => (
                    <motion.div
                      key={i}
                      animate={{ 
                        scale: [1, 1.5, 1],
                        opacity: [0.5, 1, 0.5]
                      }}
                      transition={{ 
                        duration: 1.5, 
                        repeat: Infinity,
                        delay: i * 0.3
                      }}
                      className="w-3 h-3 bg-[#C73659] rounded-full"
                    />
                  ))}
                </motion.div>

                {/* Bottom text */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.7 }}
                  className="text-sm text-[#6D2932]/60 mt-8 italic"
                >
                  "Every love story is beautiful, but ours will be my favorite"
                </motion.p>
              </motion.div>

              {/* Placeholder timeline preview */}
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 }}
                className="mt-12 flex justify-center items-center gap-4"
              >
                {[1, 2, 3, 4, 5].map((i) => (
                  <motion.div
                    key={i}
                    animate={{ 
                      opacity: [0.3, 0.6, 0.3],
                      scale: [0.9, 1, 0.9]
                    }}
                    transition={{ 
                      duration: 2, 
                      repeat: Infinity,
                      delay: i * 0.2
                    }}
                    className="w-4 h-4 rounded-full bg-[#6D2932]/30 border-2 border-[#6D2932]/40"
                  />
                ))}
              </motion.div>
              <p className="text-[#6D2932]/50 text-sm mt-4">Future milestones waiting to be created...</p>
            </motion.div>
          )}
        </div>
      </div>
    </ProtectedRoute>
  );
}
