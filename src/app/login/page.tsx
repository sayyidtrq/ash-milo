'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/context/AuthContext';
import { motion } from 'framer-motion';
import { FaUser, FaLock } from 'react-icons/fa';
import Image from 'next/image';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const { login } = useAuth();
  const router = useRouter();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    
    if (login(email, password)) {
      router.push('/welcome');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-[#561C24] via-[#6D2932] to-[#C7B7A3] relative overflow-hidden p-8">
      <div className="absolute inset-0 opacity-20">
        <Image
          src="/images/nana.jpg"
          alt="Background"
          fill
          className="object-cover"
          priority
        />
      </div>
      {/* Decorative elements */}
      <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjAwIiBoZWlnaHQ9IjIwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZGVmcz48cMOTGF0dGVybiBpZD0ic3RhcnMiIHg9IjAiIHk9IjAiIHdpZHRoPSIyMDAiIGhlaWdodD0iMjAwIiBwYXR0ZXJuVW5pdHM9InVzZXJTcGFjZU9uVXNlIj48Y2lyY2xlIGN4PSIyIiBjeT0iMiIgcj0iMSIgZmlsbD0id2hpdGUiIG9wYWNpdHk9IjAuNSIvPjwvcGF0dGVybj48L2RlZnM+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsbD0idXJsKCNzdGFycykiLz48L3N2Zz4=')] opacity-30"></div>

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md px-4"
      >
        <div className="backdrop-blur-md bg-[#E8D8C4]/20 border border-[#C7B7A3]/40 rounded-3xl p-[60px] shadow-2xl">
          <h1 className="text-4xl font-bold text-[#561C24] text-center mb-[50px]">Login</h1>
          
          <form onSubmit={handleSubmit} className="space-y-[40px]">
            <div>
              <label className="block text-[#561C24] text-sm font-medium mb-3">
                Username
              </label>
              <div className="relative">
                <FaUser className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6D2932]/60" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full bg-[#E8D8C4]/30 backdrop-blur-sm border border-[#C7B7A3]/50 rounded-xl pl-12 pr-4 py-4 text-[#561C24] placeholder-[#6D2932]/50 focus:outline-none focus:ring-2 focus:ring-[#6D2932]/50 transition-all"
                  placeholder="Enter your email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-[#561C24] text-sm font-medium mb-3">
                Password
              </label>
              <div className="relative">
                <FaLock className="absolute left-4 top-1/2 transform -translate-y-1/2 text-[#6D2932]/60" />
                <input
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full bg-[#E8D8C4]/30 backdrop-blur-sm border border-[#C7B7A3]/50 rounded-xl pl-12 pr-4 py-4 text-[#561C24] placeholder-[#6D2932]/50 focus:outline-none focus:ring-2 focus:ring-[#6D2932]/50 transition-all"
                  placeholder="Enter your password"
                  required
                />
              </div>
            </div>

            {error && (
              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-red-600 text-sm text-center"
              >
                {error}
              </motion.p>
            )}

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
              type="submit"
              className="w-full bg-[#E8D8C4] text-[#561C24] font-semibold py-4 rounded-xl shadow-lg hover:shadow-xl hover:bg-[#C7B7A3] transition-all"
            >
              Login
            </motion.button>
          </form>

          <p className="text-[#561C24]/70 text-sm text-center mt-10">
            Hint: Check the README file
          </p>
        </div>
      </motion.div>
    </div>
  );
}