import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { WelcomeVideo } from './components/WelcomeVideo';
import { InfoSection } from './components/InfoSection';
import { NotesGallery } from './components/NotesGallery';
import { GuideSection } from './components/GuideSection';
import { Concierge } from './components/Concierge';
import { ConciergeProvider } from './contexts/ConciergeContext';

export default function App() {
  const [showWelcome, setShowWelcome] = useState(true);

  return (
    <ConciergeProvider>
      <AnimatePresence mode="wait">
        {showWelcome && (
          <WelcomeVideo onComplete={() => setShowWelcome(false)} />
        )}
      </AnimatePresence>

      <div className="min-h-screen pb-20">
        {/* Hero Section */}
        <header className="relative h-[60vh] min-h-[500px] flex items-center justify-center overflow-hidden">
          {/* Background Image with Overlay */}
          <div className="absolute inset-0 z-0">
            <img
              src="https://images.unsplash.com/photo-1583422409516-2895a77efded?ixlib=rb-4.0.3&auto=format&fit=crop&w=1920&q=80"
              alt="Barcelona Cityscape"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-stone-900/40 mix-blend-multiply" />
            <div className="absolute inset-0 bg-gradient-to-t from-stone-50 via-transparent to-transparent" />
          </div>

          {/* Content */}
          <div className="relative z-10 text-center px-4 max-w-4xl mx-auto">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <span className="inline-block py-1 px-3 border border-white/30 rounded-full text-white/90 text-sm uppercase tracking-widest mb-6 backdrop-blur-sm">
                The Guest House
              </span>
              <h1 className="font-serif text-5xl md:text-7xl text-white font-medium mb-6 leading-tight drop-shadow-sm">
                Welcome Home,<br /> <span className="italic text-rose-200">Michelle</span>
              </h1>
              <p className="text-lg md:text-xl text-stone-100 font-light max-w-2xl mx-auto leading-relaxed drop-shadow-md">
                So happy to have you here! Make yourself comfortable, raid the fridge, and enjoy Barcelona.
              </p>
            </motion.div>
          </div>
        </header>

        {/* Main Content Container */}
        <main className="max-w-6xl mx-auto px-4 sm:px-6 -mt-20 relative z-20 space-y-16">

          {/* Quick Info Cards */}
          <InfoSection />

          {/* Introduction / Welcome Note */}
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="bg-white p-8 md:p-12 rounded-3xl shadow-sm border border-stone-100 text-center max-w-3xl mx-auto"
          >
            <p className="font-serif text-2xl text-stone-800 italic mb-4">
              "Mi casa es su casa."
            </p>
            <p className="text-stone-600 leading-relaxed">
              I've put together this little guide to help you settle in.
              There's wine in the fridge, clean towels in the bathroom, and the best view of the city just a short walk away.
              If you need anything at all, just text me or ask the Concierge below!
            </p>
          </motion.div>

          {/* Notes Gallery */}
          <NotesGallery />

          {/* Guide Section */}
          <GuideSection />

          {/* Concierge Section */}
          <div id="concierge">
            <div className="text-center mb-6">
              <h2 className="font-serif text-3xl text-stone-800">Your AI Concierge</h2>
              <p className="text-stone-500 mt-2">Not sure where to eat? Ask the concierge for recommendations nearby.</p>
            </div>
            <Concierge />
          </div>

        </main>

        {/* Footer */}
        <footer className="mt-24 py-12 text-center text-stone-400 text-sm border-t border-stone-200">
          <p>© {new Date().getFullYear()} Michelle's Guest House Guide</p>
          <p className="mt-2">Made with ❤️ for you</p>
        </footer>
      </div>
    </ConciergeProvider>
  );
}