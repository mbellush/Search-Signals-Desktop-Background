/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from "motion/react";

const Logo = () => {
  return (
    <div className="relative flex items-center justify-center">
      {/* Pulsing Radar Effect */}
      <div className="absolute left-[96px] top-[96px] -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute rounded-full border border-indigo-500/30"
            initial={{ width: 144, height: 144, opacity: 0.5, scale: 1 }}
            animate={{
              width: 1200,
              height: 1200,
              opacity: 0,
              scale: 2,
            }}
            transition={{
              duration: 5,
              repeat: Infinity,
              delay: i * 1.66,
              ease: "easeOut",
            }}
          />
        ))}
      </div>

      <svg width="1050" height="192" viewBox="0 0 350 64" fill="none" xmlns="http://www.w3.org/2000/svg" className="relative z-10">
        {/* Icon Section */}
        <motion.g 
          id="icon"
          animate={{
            y: [0, -2, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
        >
          {/* Outer Ring (White) */}
          <circle cx="32" cy="32" r="24" stroke="#FFFFFF" stroke-width="6"/>
          
          {/* Animated Signal Dot */}
          <motion.circle 
            cx="50" 
            cy="14" 
            r="8" 
            fill="#6366F1" 
            stroke="#0A192F" 
            stroke-width="3"
            animate={{
              fill: ["#6366F1", "#818CF8", "#6366F1"],
              scale: [1, 1.2, 1],
            }}
            transition={{
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
          
          {/* Compass/Direction Line (White) */}
          <motion.line 
            x1="32" 
            y1="32" 
            x2="46" 
            y2="18" 
            stroke="#FFFFFF" 
            stroke-width="4" 
            stroke-linecap="round"
            animate={{
              strokeWidth: [4, 5, 4],
              x2: [46, 47, 46],
              y2: [18, 17, 18],
            }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          />
        </motion.g>

        {/* Typography Section */}
        <text x="84" y="44" font-family="'Manrope', sans-serif" font-weight="800" font-size="34" letter-spacing="-1" fill="#FFFFFF">
          Search<tspan fill="#6366F1">Signals</tspan>
        </text>
      </svg>
    </div>
  );
};

export default function App() {
  return (
    <div className="relative min-h-screen w-full bg-[#0A192F] flex flex-col items-center justify-center overflow-hidden font-sans">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-900/10 blur-[150px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-900/10 blur-[150px] rounded-full" />
        
        {/* Grid Overlay */}
        <div 
          className="absolute inset-0 opacity-[0.02]" 
          style={{ 
            backgroundImage: `radial-gradient(#FFFFFF 1px, transparent 1px)`,
            backgroundSize: '60px 60px'
          }} 
        />
      </div>

      {/* Main Content */}
      <motion.div 
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1.5, ease: "easeOut" }}
        className="relative z-10"
      >
        <Logo />
      </motion.div>
    </div>
  );
}
