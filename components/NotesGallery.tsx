import React from 'react';
import { motion } from 'framer-motion';
import { Note } from '../types';

const NOTES: Note[] = [
  {
    id: '1',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    text: "Left your favorite Pinot in the fridge! 🍷",
    rotation: -2
  },
  {
    id: '2',
    imageUrl: '/assets/aeropress.jpg',
    text: "This is the coffee angle, feel free to use. It's an Aeropress, google it.",
    rotation: 3
  },
  {
    id: '3',
    imageUrl: 'https://picsum.photos/400/300?random=3',
    text: "The sunrise from the balcony is magic.",
    rotation: -1
  },
  {
    id: '4',
    imageUrl: '/assets/earplugs.jpg',
    text: "Quies earplugs in the bathroom drawer. Sleep tight! 🌙",
    rotation: 2
  }
];

export const NotesGallery: React.FC = () => {
  return (
    <section className="py-12">
      <div className="text-center mb-10">
        <h2 className="font-serif text-3xl text-stone-800 mb-2">Little Notes for You</h2>
        <p className="text-stone-500">Just a few things to make your stay special.</p>
      </div>
      
      <div className="flex flex-wrap justify-center gap-8 md:gap-12 px-4">
        {NOTES.map((note, index) => (
          <motion.div
            key={note.id}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            whileHover={{ scale: 1.05, rotate: 0, zIndex: 10 }}
            className="bg-white p-3 pb-8 shadow-md hover:shadow-xl transition-shadow duration-300 w-full max-w-xs cursor-pointer"
            style={{ transform: `rotate(${note.rotation}deg)` }}
          >
            <div className="aspect-[4/3] bg-stone-200 overflow-hidden mb-4">
              <img 
                src={note.imageUrl} 
                alt="Note" 
                className="w-full h-full object-cover filter sepia-[0.2]"
                onError={(e) => {
                  // Fallback if image isn't uploaded yet
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/e7e5e4/a8a29e?text=Upload+Photo';
                }}
              />
            </div>
            <p className="font-handwriting text-stone-700 font-medium text-center font-serif italic leading-snug">
              {note.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};