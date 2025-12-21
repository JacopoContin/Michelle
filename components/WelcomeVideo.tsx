import React from 'react';
import { motion } from 'framer-motion';
import { Music } from 'lucide-react';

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
            <div className="w-8 h-8 rounded-full bg-rose-500 flex items-center justify-center text-white shadow-lg">
                <Music size={16} />
            </div>
            <div className="text-left">
                <p className="text-white text-sm font-medium leading-none">Listen to Greeting</p>
                <p className="text-white/60 text-xs mt-0.5">A little song for you</p>
            </div>
        </motion.a>
    );
}
