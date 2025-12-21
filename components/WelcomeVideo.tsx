import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface WelcomeVideoProps {
    onComplete: () => void;
}

export function WelcomeVideo({ onComplete }: WelcomeVideoProps) {
    const [isVisible, setIsVisible] = useState(true);

    const handleClose = () => {
        setIsVisible(false);
        // Allow animation to finish before calling onComplete
        setTimeout(onComplete, 800);
    };

    return (
        <AnimatePresence>
            {isVisible && (
                <motion.div
                    className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-sm p-4 md:p-8"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0, transition: { duration: 0.8, ease: "easeInOut" } }}
                >
                    <div className="relative w-full max-w-5xl aspect-video rounded-2xl overflow-hidden shadow-2xl border border-white/10 bg-black">

                        <button
                            onClick={handleClose}
                            className="absolute top-4 right-4 z-20 p-2 bg-black/40 hover:bg-black/60 text-white rounded-full backdrop-blur-md transition-all duration-300 border border-white/10"
                            aria-label="Close welcome video"
                        >
                            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                                <line x1="18" y1="6" x2="6" y2="18"></line>
                                <line x1="6" y1="6" x2="18" y2="18"></line>
                            </svg>
                        </button>

                        <video
                            src="/assets/welcome.mp4"
                            className="w-full h-full object-contain"
                            controls
                            autoPlay
                            playsInline
                            onEnded={handleClose}
                        >
                            Your browser does not support the video tag.
                        </video>

                        <motion.div
                            initial={{ opacity: 0, y: 10 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.5 }}
                            className="absolute bottom-6 left-0 right-0 text-center pointer-events-none"
                        >
                            <p className="text-white/60 text-sm font-medium tracking-widest uppercase">Welcome Home, Michelle</p>
                        </motion.div>
                    </div>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
