'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import Confetti from 'react-confetti';
import ProtectedRoute from '@/components/ProtectedRoute';
import { useAuth } from '@/context/AuthContext';
import { FaHeart, FaDownload } from 'react-icons/fa';

export default function CelebrationPage() {
  const { user } = useAuth();
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });
  const [showConfetti, setShowConfetti] = useState(true);

  useEffect(() => {
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });

    const timer = setTimeout(() => {
      setShowConfetti(false);
    }, 10000); // Stop confetti after 10 seconds

    return () => clearTimeout(timer);
  }, []);

  return (
    <ProtectedRoute>
      {showConfetti && (
        <Confetti
          width={windowSize.width}
          height={windowSize.height}
          numberOfPieces={500}
          recycle={false}
        />
      )}

      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] via-[#D4C4B0] to-[#C7B7A3] flex items-center justify-center px-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5 }}
          className="text-center max-w-3xl"
        >
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="mb-8"
          >
            <FaHeart className="text-9xl text-[#C73659] mx-auto" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-6xl font-bold mb-6 bg-gradient-to-r from-[#561C24] to-[#C73659] bg-clip-text text-transparent"
          >
            bhaaaap
          </motion.h1>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="space-y-6"
          >
            <p className="text-3xl font-bold text-[#561C24]">
               kelas {user?.name} 
            </p>
            
            <p className="text-xl text-[#6D2932]">
              OFFICIALLY MARRIED
            </p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
              className="bg-[#F5EFE6]/90 backdrop-blur-sm p-8 rounded-2xl shadow-xl mt-8 border-2 border-[#6D2932]/20"
            >
              <p className="text-lg text-[#561C24] italic">
                &ldquo;Sikap kamu towards me kalau bisa jangan berubah yaa pas jadi cewe gueh, tetep jadi nana yg cool, baik hati, menyenangkan, iseng yang aku kenal&rdquo;
              </p>
              <p className="text-right text-[#6D2932] mt-4 font-semibold">
                - Sayyid
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
              className="flex gap-4 justify-center mt-8"
            >
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="bg-gradient-to-r from-[#C73659] to-[#6D2932] text-white px-8 py-4 rounded-full font-bold shadow-lg flex items-center gap-2"
              >
                <FaDownload />
                Save This Moment
              </motion.button>
            </motion.div>

            <p className="text-sm text-[#6D2932]/70 mt-8">
              {new Date().toLocaleDateString('id-ID', {
                weekday: 'long',
                year: 'numeric',
                month: 'long',
                day: 'numeric'
              })}
            </p>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );
}
