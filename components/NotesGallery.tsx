import React from 'react';
import { motion } from 'framer-motion';
import { Note } from '../types';
import { ArrowRight, ExternalLink } from 'lucide-react';

const NOTES: Note[] = [
  {
    id: 'earplugs',
    imageUrl: '/assets/earplugs.jpg',
    text: "Quies earplugs in the bathroom drawer. Sleep tight!",
    rotation: -2
  },
  {
    id: 'cabinet',
    imageUrl: '/assets/cabinet.jpg',
    text: "Cleared a cabinet shelf just for your things.",
    rotation: 1
  },
  {
    id: 'closet',
    imageUrl: '/assets/closet.jpg',
    text: "Utility closet: Vacuum, luggage space, and extra hangers.",
    rotation: 3
  },
  {
    id: 'coffee',
    imageUrl: '/assets/coffee-setup.jpg',
    text: "Aeropress with fresh beans and grinder.",
    actionText: "Watch Video Guide",
    link: "https://www.youtube.com/watch?v=Ap0bFs7gRsA",
    rotation: -1
  },
  {
    id: 'remote',
    imageUrl: '/assets/led-remote.jpg',
    text: "Mood lighting. RGB for colors, W for white.",
    rotation: 2
  },
  {
    id: 'table',
    imageUrl: '/assets/table-note.jpg',
    text: "Feel free to use all of this! I don't smoke 😜",
    rotation: -3
  },
  {
    id: 'towels',
    imageUrl: '/assets/towels.jpg',
    text: "Fresh towels stacked and ready for you.",
    rotation: 1
  },
  {
    id: 'yoga',
    imageUrl: '/assets/yoga-fan.jpg',
    text: "Yoga mat & fan for your morning stretch.",
    rotation: -2
  },
  {
    id: 'pantry',
    imageUrl: '/assets/pantry.jpg',
    text: "Pantry is stocked. Everything here is fair game!",
    rotation: 2
  }
];

export const NotesGallery: React.FC = () => {
  const handleNoteClick = (note: Note) => {
    if (note.link) {
      window.open(note.link, '_blank', 'noreferrer');
    }
  };

  return (
    <section className="py-12">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl text-stone-800 mb-2">Little Notes for You</h2>
        <p className="text-stone-500">Just a few things to make your stay special.</p>
      </div>

      <div className="flex flex-wrap justify-center gap-8 md:gap-10 px-4">
        {NOTES.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            className={`bg-white p-3 pb-8 shadow-md hover:shadow-xl transition-shadow duration-300 w-full max-w-[280px] ${note.link ? 'cursor-pointer ring-2 ring-transparent hover:ring-rose-200' : ''}`}
            style={{ transform: `rotate(${note.rotation}deg)` }}
            onClick={() => handleNoteClick(note)}
          >
            <div className="aspect-[4/3] bg-stone-200 overflow-hidden mb-4 relative group">
              <img
                src={note.imageUrl}
                alt="Note"
                className="w-full h-full object-cover filter sepia-[0.1]"
                onError={(e) => {
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/e7e5e4/a8a29e?text=Upload+Photo';
                }}
              />
              {note.link && (
                <div className="absolute inset-0 bg-stone-900/0 group-hover:bg-stone-900/10 transition-colors flex items-center justify-center pointer-events-none">
                  <div className="bg-white/90 text-stone-800 px-3 py-1 rounded-full text-xs font-medium opacity-0 group-hover:opacity-100 transform translate-y-2 group-hover:translate-y-0 transition-all duration-300 shadow-sm flex items-center gap-1">
                    Play Video <ExternalLink size={12} />
                  </div>
                </div>
              )}
            </div>
            <div className="font-handwriting text-stone-700 font-medium text-center font-serif italic leading-snug text-sm">
              <p>{note.text}</p>
              {note.actionText && (
                <div className="mt-2 not-italic">
                  <span className="inline-flex items-center gap-1 text-rose-600 font-sans text-xs font-bold uppercase tracking-wide border-b border-rose-200 pb-0.5 hover:text-rose-700 hover:border-rose-400 transition-colors">
                    {note.actionText}
                    <ArrowRight size={12} />
                  </span>
                </div>
              )}
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};