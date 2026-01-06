'use client';

import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useAuth } from '@/context/AuthContext';
import ProtectedRoute from '@/components/ProtectedRoute';
import { FaImages, FaList, FaHeart, FaPlay, FaPause, FaStepForward, FaStepBackward, FaTimes } from 'react-icons/fa';
import Image from 'next/image';
import AudioPlayer from 'react-h5-audio-player';
import 'react-h5-audio-player/lib/styles.css';

export default function WelcomePage() {
  const router = useRouter();
  const { user } = useAuth();
  const [isLetterOpen, setIsLetterOpen] = useState(false);
  const [currentSongIndex, setCurrentSongIndex] = useState(0);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioRef = useRef<AudioPlayer>(null);

  const songs = [
    { title: "I Wanna Be Yours", artist: 'Artic Monkeys', src: '/music/song1.mp3' },
    { title: "You're Gonna Live Forever In Me", artist: 'John Mayer', src: '/music/song2.mp3' },
  ];

  const features = [
    {
      title: 'Gallery',
      description: 'Collection of our memorable moments sampe saat ini dan untuk collect moments selanjutnya',
      icon: FaImages,
      href: '/gallery'
    },
    {
      title: 'Why You?',
      description: 'Ini agak alay tapi yaudalaah, reasons why i choose u',
      icon: FaList,
      href: '/reasons'
    },
    {
      title: '??',
      description: 'hhmsz',
      icon: FaHeart,
      href: '/question'
    }
  ];

  const galleryImages = [
    '/images/photo5.jpeg',
    '/images/photo2.jpeg',
    '/images/photo3.jpeg',
    '/images/photo4.jpeg',
  ];

  const nextSong = () => {
    setCurrentSongIndex((prev) => (prev + 1) % songs.length);
    setIsPlaying(false);
  };

  const prevSong = () => {
    setCurrentSongIndex((prev) => (prev - 1 + songs.length) % songs.length);
    setIsPlaying(false);
  };

  const togglePlay = () => {
    const audio = audioRef.current?.audio.current;
    if (audio) {
      if (isPlaying) {
        audio.pause();
      } else {
        audio.play();
      }
      setIsPlaying(!isPlaying);
    }
  };

  return (
    <ProtectedRoute>
      <div className="min-h-screen bg-gradient-to-br from-[#E8D8C4] to-[#C7B7A3]">
        {/* Hero Section */}
        <div className="relative h-screen flex items-center justify-center overflow-hidden">
          <div className="absolute inset-0">
            <Image
              src="/images/hero.jpg"
              alt="Hero Background"
              fill  
              className="object-cover"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-br from-[#561C24]/80 via-[#6D2932]/70 to-[#561C24]/60"></div>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="relative z-10 text-center px-4 max-w-4xl"
          >
            <h1 className="text-6xl md:text-7xl font-bold text-white mb-6">
              Hello !
            </h1>
            <p className="text-xl md:text-2xl text-[#E8D8C4] mb-8">
              Im not good at copywriting, gatau mau nulis apa lol, pokoknya ini hero section
            </p>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => router.push('/question')}
              className="bg-[#561C24] hover:bg-[#6D2932] text-white px-10 py-4 rounded-full text-lg font-semibold shadow-2xl transition-all"
            >
              Kindly Explore 
            </motion.button>
          </motion.div>

          <motion.div
            animate={{ y: [0, 10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
          >
            <div className="w-6 h-10 border-2 border-white/50 rounded-full flex items-start justify-center p-2">
              <div className="w-1 h-3 bg-white/50 rounded-full"></div>
            </div>
          </motion.div>
        </div>

        {/* Features Section */}
        <div className="py-20 px-4 min-h-screen">
          <div className="container mx-auto max-w-6xl">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="text-5xl font-bold text-[#561C24] text-center mb-4"
            >
              Sedikit Overview 
            </motion.h2>
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              className="text-center text-[#6D2932] mb-16 text-lg"
            >
              Tentang what this website has to offer dan fitur-fiturnya
            </motion.p>

            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {features.map((feature, index) => {
                const Icon = feature.icon;
                
                return (
                  <motion.div
                    key={feature.title}
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: index * 0.1 }}
                    whileHover={{ y: -10 }}
                    onClick={() => router.push(feature.href)}
                    className="cursor-pointer"
                  >
                    <div className="bg-white rounded-3xl p-8 shadow-lg hover:shadow-2xl transition-all h-full text-center">
                      <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-[#561C24] to-[#6D2932] rounded-2xl flex items-center justify-center">
                        <Icon className="text-4xl text-white" />
                      </div>
                      <h3 className="text-xl font-bold text-[#561C24] mb-3">{feature.title}</h3>
                      <p className="text-[#6D2932]/70 text-sm leading-relaxed">{feature.description}</p>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Special Section - Photo, Music, Letter */}
        <div className="py-20 px-4 bg-[#F5EDE4]">
          <div className="container mx-auto max-w-6xl">
            {/* Top Row - Photo & Music Player */}
            <div className="grid md:grid-cols-2 gap-6 mb-6">
              {/* Photo Card */}
              <motion.div
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-[#561C24] rounded-3xl p-6 relative overflow-hidden"
              >
                <div className="relative aspect-[4/3] rounded-2xl overflow-hidden">
                  <Image
                    src="/images/photo10.jpeg"
                    alt="Us"
                    fill
                    className="object-cover"
                  />
                  {/* Overlay text */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-6">
                    <p className="text-white/80 text-sm italic">nice</p>
                  </div>
                </div>
              </motion.div>

              {/* Music Player Card */}
              <motion.div
                initial={{ opacity: 0, x: 30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                className="bg-white rounded-3xl p-6 flex flex-col items-center justify-center"
              >
                {/* Vinyl Record */}
                <motion.div
                  animate={isPlaying ? { rotate: 360 } : { rotate: 0 }}
                  transition={isPlaying ? { duration: 8, repeat: Infinity, ease: "linear" } : { duration: 0 }}
                  className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-900 to-gray-700 mb-6 flex items-center justify-center relative"
                >
                  <div className="w-12 h-12 rounded-full bg-[#561C24] flex items-center justify-center">
                    <div className="w-3 h-3 rounded-full bg-white"></div>
                  </div>
                  {/* Vinyl grooves */}
                  <div className="absolute inset-4 rounded-full border border-gray-600"></div>
                  <div className="absolute inset-8 rounded-full border border-gray-600"></div>
                </motion.div>

                <h3 className="text-lg font-bold text-[#561C24] mb-1">{songs[currentSongIndex].title}</h3>
                <p className="text-[#6D2932]/70 text-sm mb-6">{songs[currentSongIndex].artist}</p>

                {/* Custom Controls */}
                <div className="flex items-center gap-6">
                  <button onClick={prevSong} className="text-[#561C24] hover:text-[#6D2932] transition-colors">
                    <FaStepBackward size={20} />
                  </button>
                  <button 
                    onClick={togglePlay}
                    className="w-12 h-12 bg-[#561C24] rounded-full flex items-center justify-center text-white hover:bg-[#6D2932] transition-colors"
                  >
                    {isPlaying ? <FaPause size={16} /> : <FaPlay size={16} className="ml-1" />}
                  </button>
                  <button onClick={nextSong} className="text-[#561C24] hover:text-[#6D2932] transition-colors">
                    <FaStepForward size={20} />
                  </button>
                </div>

                {/* Hidden Audio Player */}
                <div className="hidden">
                  <AudioPlayer
                    ref={audioRef}
                    src={songs[currentSongIndex].src}
                    autoPlay={false}
                    onPlay={() => setIsPlaying(true)}
                    onPause={() => setIsPlaying(false)}
                    onEnded={nextSong}
                  />
                </div>
              </motion.div>
            </div>

            {/* Letter Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="bg-[#561C24] rounded-3xl p-8 mb-6 cursor-pointer relative"
              onClick={() => setIsLetterOpen(true)}
            >
              <div className="flex items-start gap-8">
                <div className="flex-1">
                  <h3 className="text-2xl font-bold text-white mb-4 border-b-2 border-[#C7B7A3] pb-2 inline-block">
                    A LETTER FOR YOU
                  </h3>
                  <p className="text-[#E8D8C4]/80 leading-relaxed">
                    Pencet Aja Beb
                  </p>
                  <p className="text-[#C7B7A3] mt-4 text-sm">
                    with love, Sayyid
                  </p>
                </div>
                <div className="hidden md:block">
                  {/* Heart decoration */}
                  <div className="w-32 h-32 flex items-center justify-center">
                    <FaHeart className="text-[#E8D8C4]/30 text-8xl" />
                  </div>
                </div>
              </div>
            </motion.div>

            {/* Gallery Grid */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {galleryImages.map((img, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1 }}
                  className="relative aspect-square rounded-2xl overflow-hidden group"
                >
                  <Image
                    src={img}
                    alt={`Gallery ${index + 1}`}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-300 sepia-[.3]"
                  />
                  <div className="absolute bottom-2 right-2">
                    <FaHeart className="text-[#561C24] text-xl" />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>

        {/* Letter Popup Modal */}
        <AnimatePresence>
          {isLetterOpen && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4"
              onClick={() => setIsLetterOpen(false)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                className="bg-[#E8D8C4] rounded-3xl p-8 max-w-2xl w-full max-h-[80vh] overflow-y-auto relative"
                onClick={(e) => e.stopPropagation()}
              >
                <button
                  onClick={() => setIsLetterOpen(false)}
                  className="absolute top-4 right-4 text-[#561C24] hover:text-[#6D2932]"
                >
                  <FaTimes size={24} />
                </button>

                <h2 className="text-3xl font-bold text-[#561C24] mb-6 text-center">
                  Dear {user?.name},
                </h2>
                
                <div className="text-[#6D2932] leading-relaxed space-y-4">
                  <p>
                    Hi Na ini a short letter dari aku (Sayyid) tentang <span> <b> perasaan aku</b></span> ke kamu
                  </p>
                  <p>
                    
                  </p>
                  <p>
                    
                  </p>
                </div>

                <p className="text-right text-[#561C24] font-semibold mt-8">
                  With all my love,<br />
                  Sayyid
                </p>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Footer Nav */}
        <div className="py-6 px-4 bg-white border-t border-[#C7B7A3]/30">
          <div className="container mx-auto max-w-6xl flex justify-between">
            <button className="px-6 py-2 border border-[#561C24] text-[#561C24] rounded-lg hover:bg-[#561C24] hover:text-white transition-all">
              Go back
            </button>
            <button 
              onClick={() => router.push('/gallery')}
              className="px-6 py-2 border border-[#561C24] text-[#561C24] rounded-lg hover:bg-[#561C24] hover:text-white transition-all"
            >
              Next page
            </button>
          </div>
        </div>
      </div>
    </ProtectedRoute>
  );
}