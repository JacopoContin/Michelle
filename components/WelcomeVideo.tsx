import React from 'react';
import { motion } from 'framer-motion';


export function WelcomeVideo() {
    return (
        <motion.a
            href="https://suno.com/song/850d8aa0-1121-485d-8ffa-12c8408cf681"
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 flex items-center gap-3 px-5 py-3 bg-white/10 hover:bg-white/20 backdrop-blur-md rounded-full border border-white/20 transition-all group mx-auto w-fit no-underline"
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
        >

            <div className="text-left">
                <p className="text-white text-sm font-medium leading-none">Welcome Song</p>
                <p className="text-white/60 text-xs mt-0.5">A little greeting for you</p>
            </div>
            <div className="relative w-12 h-12 rounded-full overflow-hidden shadow-lg border-2 border-white/20 group-hover:border-rose-500/50 transition-colors">
                <video
                    src="/assets/welcome-preview.mp4"
                    className="w-full h-full object-cover"
                    autoPlay
                    muted
                    loop
                    playsInline
                />
            </div>
        </motion.a>
    );
}
