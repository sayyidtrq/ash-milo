'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { FaHeart, FaImages, FaClock, FaList, FaQuestion, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';

export default function Navbar() {
  const pathname = usePathname();
  const { logout, user } = useAuth();
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  if (!user || pathname === '/login') return null;

  const isWelcomePage = pathname === '/welcome';

  const navItems = [
    { href: '/welcome', label: 'Home', icon: FaHeart },
    { href: '/gallery', label: 'Gallery', icon: FaImages },
    { href: '/timeline', label: 'Timeline', icon: FaClock },
    { href: '/reasons', label: 'Reasons', icon: FaList },
    { href: '/question', label: '???', icon: FaQuestion },
  ];

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <nav className={`fixed top-0 left-0 right-0 z-50 ${isWelcomePage ? 'bg-transparent' : 'bg-white backdrop-blur-md shadow-md'}`}>
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className={`text-xl font-bold ${isWelcomePage ? 'text-white' : 'text-[#561C24]'}`}
            >
              For Nana
            </motion.div>

            {/* Desktop Menu */}
            <div className="hidden md:flex items-center gap-6">
              {navItems.map((item) => {
                const isActive = pathname === item.href;
                
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={`flex items-center gap-2 transition-colors ${
                      isWelcomePage 
                        ? isActive ? 'text-white font-semibold' : 'text-white hover:text-white'
                        : isActive ? 'text-[#561C24] font-semibold' : 'text-[#6D2932]/70 hover:text-[#561C24]'
                    }`}
                  >
                    {item.label}
                  </Link>
                );
              })}
              
              <button
                onClick={logout}
                className={`flex items-center gap-2 transition-colors ${
                  isWelcomePage 
                    ? 'text-white hover:text-red-300'
                    : 'text-[#6D2932]/70 hover:text-red-500'
                }`}
              >
                <FaSignOutAlt />
                Logout
              </button>
            </div>

            {/* Mobile Hamburger Button */}
            <motion.button
              whileTap={{ scale: 0.9 }}
              onClick={toggleMobileMenu}
              className={`md:hidden p-2 rounded-lg transition-colors ${
                isWelcomePage 
                  ? 'text-white hover:bg-white/10' 
                  : 'text-[#561C24] hover:bg-[#561C24]/10'
              }`}
            >
              {isMobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </motion.button>
          </div>
        </div>
      </nav>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={closeMobileMenu}
              className="fixed inset-0 bg-black/50 z-40 md:hidden"
            />

            {/* Mobile Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'tween', duration: 0.3 }}
              className="fixed top-0 right-0 h-full w-72 bg-[#F5EFE6] shadow-2xl z-50 md:hidden"
            >
              {/* Menu Header */}
              <div className="flex items-center justify-between p-4 border-b border-[#6D2932]/20">
                <span className="text-xl font-bold text-[#561C24]">Menu</span>
                <motion.button
                  whileTap={{ scale: 0.9 }}
                  onClick={closeMobileMenu}
                  className="p-2 text-[#561C24] hover:bg-[#561C24]/10 rounded-lg"
                >
                  <FaTimes size={24} />
                </motion.button>
              </div>

              {/* Menu Items */}
              <div className="py-4">
                {navItems.map((item, index) => {
                  const isActive = pathname === item.href;
                  const Icon = item.icon;
                  
                  return (
                    <motion.div
                      key={item.href}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.05 }}
                    >
                      <Link
                        href={item.href}
                        onClick={closeMobileMenu}
                        className={`flex items-center gap-4 px-6 py-4 transition-colors ${
                          isActive 
                            ? 'bg-[#561C24]/10 text-[#561C24] font-semibold border-r-4 border-[#C73659]' 
                            : 'text-[#6D2932] hover:bg-[#561C24]/5 hover:text-[#561C24]'
                        }`}
                      >
                        <Icon className="text-xl" style={{ imageRendering: 'pixelated' }} />
                        <span>{item.label}</span>
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              {/* Logout Button */}
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: navItems.length * 0.05 }}
                className="absolute bottom-0 left-0 right-0 p-4 border-t border-[#6D2932]/20"
              >
                <button
                  onClick={() => {
                    closeMobileMenu();
                    logout();
                  }}
                  className="flex items-center gap-4 w-full px-6 py-4 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                >
                  <FaSignOutAlt className="text-xl" />
                  <span>Logout</span>
                </button>
              </motion.div>

              {/* Decorative Hearts */}
              <div className="absolute bottom-24 left-0 right-0 flex justify-center gap-2 opacity-20">
                <FaHeart className="text-[#C73659] text-2xl" />
                <FaHeart className="text-[#C73659] text-3xl" />
                <FaHeart className="text-[#C73659] text-2xl" />
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
}
