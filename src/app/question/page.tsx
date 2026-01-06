'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useRouter } from 'next/navigation';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FaHeart, FaEnvelope, FaArrowLeft, FaArrowRight } from 'react-icons/fa';

export default function QuestionPage() {
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [currentMessageIndex, setCurrentMessageIndex] = useState(0);
  const [nahClickCount, setNahClickCount] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const router = useRouter();

  const messages = [
    "Soo after everything we've been through",
    "Every hour and minute we've spent together.",
    "I've come to realize just how special you are to me.",
    "Im in love dude.",
    "So, what do you say?",
  ];

  const isLastMessage = currentMessageIndex === messages.length - 1;

  const handleOpenLetter = () => {
    setIsLetterOpen(true);
  };

  const handleNext = () => {
    if (currentMessageIndex < messages.length - 1) {
      setCurrentMessageIndex(currentMessageIndex + 1);
    }
  };

  const handleBack = () => {
    if (currentMessageIndex > 0) {
      setCurrentMessageIndex(currentMessageIndex - 1);
    }
  };

  const handleYes = () => {
    setIsProcessing(true);
    setTimeout(() => {
      router.push('/celebration');
    }, 1500);
  };

  const handleNah = () => {
    setNahClickCount(nahClickCount + 1);
  };

  const nahButtonText = [
    'Nah',
    'Are u sure? ',
    'Pretty please? ',
    'One more chance?',
    'Okay fine... Yes! '
  ];

  const getNahButtonText = () => {
    if (nahClickCount >= 4) {
      // Auto click yes after many nah clicks
      setTimeout(() => handleYes(), 500);
      return 'Yes!';
    }
    return nahButtonText[Math.min(nahClickCount, nahButtonText.length - 1)];
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] via-[#D4C4B0] to-[#C7B7A3] flex items-center justify-center px-4">
        <AnimatePresence mode="wait">
          {isProcessing ? (
            <motion.div
              key="processing"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="text-center"
            >
              <motion.div
                animate={{ scale: [1, 1.3, 1] }}
                transition={{ duration: 0.8, repeat: Infinity }}
              >
                <FaHeart className="text-8xl text-[#561C24] mx-auto" />
              </motion.div>
              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-2xl text-[#561C24] mt-6 font-medium"
              >
                LLEETSGOOOOO
              </motion.p>
            </motion.div>
          ) : !isLetterOpen ? (
            /* Closed Letter */
            <motion.div
              key="closed-letter"
              initial={{ opacity: 0, y: 50 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -50 }}
              className="text-center"
            >
              <motion.h2
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-3xl md:text-4xl font-bold text-[#561C24] mb-8"
              >
                A Special Letter 💌
              </motion.h2>

              <motion.div
                whileHover={{ scale: 1.05, rotate: [0, -2, 2, 0] }}
                whileTap={{ scale: 0.95 }}
                onClick={handleOpenLetter}
                className="cursor-pointer relative"
              >
                {/* Envelope */}
                <motion.div
                  animate={{ y: [0, -10, 0] }}
                  transition={{ duration: 2, repeat: Infinity, ease: "easeInOut" }}
                  className="relative"
                >
                  <div className="w-72 h-48 md:w-96 md:h-64 bg-[#F5EFE6] rounded-lg shadow-2xl mx-auto relative overflow-hidden border-4 border-[#6D2932]">
                    Envelope flap
                    <div className="absolute top-0 left-0 right-0 h-24 md:h-32 bg-[#6D2932]" 
                         style={{ clipPath: 'polygon(0 0, 50% 100%, 100% 0)' }}>
                    </div>
                    
                   

                    {/* Open It text */}
                    <div className="absolute bottom-8 md:bottom-12 left-1/2 transform -translate-x-1/2">
                      <motion.p
                        animate={{ opacity: [0.7, 1, 0.7] }}
                        transition={{ duration: 1.5, repeat: Infinity }}
                        className="text-[#561C24] font-bold text-lg md:text-xl"
                      >
                        Open It ✨
                      </motion.p>
                    </div>
                  </div>
                </motion.div>
              </motion.div>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                className="text-[#6D2932] mt-8 text-lg"
              >
                Click to open 💕
              </motion.p>
            </motion.div>
          ) : (
            /* Opened Letter with Messages */
            <motion.div
              key="opened-letter"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="w-full max-w-lg mx-auto"
            >
              {/* Letter Paper */}
              <motion.div
                initial={{ rotateX: -90 }}
                animate={{ rotateX: 0 }}
                transition={{ duration: 0.5 }}
                className="bg-[#F5EFE6] rounded-lg shadow-2xl p-8 md:p-12 border-4 border-[#6D2932] relative"
              >
                {/* Decorative corner */}
                <div className="absolute top-0 left-0 w-16 h-16 border-t-4 border-l-4 border-[#C73659] rounded-tl-lg"></div>
                <div className="absolute bottom-0 right-0 w-16 h-16 border-b-4 border-r-4 border-[#C73659] rounded-br-lg"></div>

                {/* Message Counter */}
                <div className="text-center mb-4">
                  <span className="text-[#6D2932] text-sm font-medium">
                    {currentMessageIndex + 1} / {messages.length}
                  </span>
                </div>

                {/* Message Content */}
                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentMessageIndex}
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    transition={{ duration: 0.3 }}
                    className="min-h-[120px] flex items-center justify-center"
                  >
                    <p className="text-xl md:text-2xl text-[#561C24] text-center font-medium leading-relaxed">
                      {messages[currentMessageIndex]}
                    </p>
                  </motion.div>
                </AnimatePresence>

                {/* Navigation / Action Buttons */}
                <div className="mt-8">
                  {!isLastMessage ? (
                    /* Navigation Buttons */
                    <div className="flex justify-between items-center">
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleBack}
                        disabled={currentMessageIndex === 0}
                        className={`flex items-center gap-2 px-6 py-3 rounded-full font-medium transition-all ${
                          currentMessageIndex === 0
                            ? 'bg-gray-300 text-gray-500 cursor-not-allowed'
                            : 'bg-[#6D2932] text-white hover:bg-[#561C24]'
                        }`}
                      >
                        <FaArrowLeft /> Back
                      </motion.button>

                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={handleNext}
                        className="flex items-center gap-2 px-6 py-3 rounded-full font-medium bg-[#C73659] text-white hover:bg-[#A62D4E] transition-all"
                      >
                        Next <FaArrowRight />
                      </motion.button>
                    </div>
                  ) : (
                    /* Final Question with Yes/Nah Buttons */
                    <motion.div
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className="text-center"
                    >
                      <motion.h3
                        animate={{ scale: [1, 1.02, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-2xl md:text-3xl font-bold text-[#561C24] mb-6"
                      >
                        Will you be my girlfriend? 💕
                      </motion.h3>

                      <div className="flex gap-4 justify-center items-center flex-wrap">
                        <motion.button
                          whileHover={{ scale: 1.1 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleYes}
                          className="bg-gradient-to-r from-[#C73659] to-[#6D2932] text-white px-10 py-4 rounded-full font-bold text-xl shadow-xl hover:shadow-2xl transition-all"
                        >
                          Yes! 💖
                        </motion.button>

                        <motion.button
                          whileHover={{ scale: nahClickCount >= 3 ? 1.1 : 0.9, x: nahClickCount >= 1 && nahClickCount < 4 ? [0, -5, 5, -5, 5, 0] : 0 }}
                          whileTap={{ scale: 0.95 }}
                          onClick={handleNah}
                          animate={nahClickCount >= 1 && nahClickCount < 4 ? { x: [0, -3, 3, -3, 3, 0] } : {}}
                          className={`px-8 py-3 rounded-full font-bold text-lg shadow-lg transition-all ${
                            nahClickCount >= 4
                              ? 'bg-gradient-to-r from-[#C73659] to-[#6D2932] text-white'
                              : 'bg-[#A89F91] text-white hover:bg-[#8B8379]'
                          }`}
                        >
                          {getNahButtonText()}
                        </motion.button>
                      </div>

                      {nahClickCount > 0 && nahClickCount < 4 && (
                        <motion.p
                          initial={{ opacity: 0 }}
                          animate={{ opacity: 1 }}
                          className="text-[#6D2932] mt-4 text-sm"
                        >
                          {nahClickCount === 1 && "Come on~ 🥺"}
                          {nahClickCount === 2 && "I promise I'll make you happy! 💕"}
                          {nahClickCount === 3 && "Okay okay, one more click... 😏"}
                        </motion.p>
                      )}

                      {/* Back button */}
                      <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        onClick={handleBack}
                        className="mt-6 text-[#6D2932] underline text-sm hover:text-[#561C24]"
                      >
                        ← Read again
                      </motion.button>
                    </motion.div>
                  )}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </ProtectedRoute>
  );
}
