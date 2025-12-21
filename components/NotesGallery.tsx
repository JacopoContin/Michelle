import React from 'react';
import { motion } from 'framer-motion';
import { Note } from '../types';

const NOTES: Note[] = [
  {
    id: 'coffee',
    imageUrl: '/assets/coffee-setup.jpg',
    text: "The coffee lab: Grinder, Aeropress, and beans ready to go.",
    rotation: -2
  },
  {
    id: 'pantry',
    imageUrl: '/assets/pantry.jpg',
    text: "Pantry is stocked. Everything here is fair game!",
    rotation: 1
  },
  {
    id: 'table',
    imageUrl: '/assets/table-note.jpg',
    text: "Regarding the rolling papers: 'Feel free to use all of this!'",
    rotation: 3
  },
  {
    id: 'towels',
    imageUrl: '/assets/towels.jpg',
    text: "Fresh towels stacked and ready for you.",
    rotation: -1
  },
  {
    id: 'yoga',
    imageUrl: '/assets/yoga-fan.jpg',
    text: "Yoga mat & fan for your morning stretch.",
    rotation: 2
  },
  {
    id: 'remote',
    imageUrl: '/assets/led-remote.jpg',
    text: "The remote with 'L' controls the mood lighting.",
    rotation: -3
  },
  {
    id: 'closet',
    imageUrl: '/assets/closet.jpg',
    text: "Utility closet: Vacuum, luggage space, and extra hangers.",
    rotation: 1
  },
  {
    id: 'cabinet',
    imageUrl: '/assets/cabinet.jpg',
    text: "Cleared a cabinet shelf just for your things.",
    rotation: -2
  },
  {
    id: 'wine',
    imageUrl: 'https://picsum.photos/400/300?random=1',
    text: "Left your favorite Pinot in the fridge! 🍷",
    rotation: 2
  },
  {
    id: 'earplugs',
    imageUrl: '/assets/earplugs.jpg',
    text: "Quies earplugs in the bathroom drawer. Sleep tight! 🌙",
    rotation: -1
  }
];

export const NotesGallery: React.FC = () => {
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
            className="bg-white p-3 pb-8 shadow-md hover:shadow-xl transition-shadow duration-300 w-full max-w-[280px] cursor-pointer"
            style={{ transform: `rotate(${note.rotation}deg)` }}
          >
            <div className="aspect-[4/3] bg-stone-200 overflow-hidden mb-4">
              <img 
                src={note.imageUrl} 
                alt="Note" 
                className="w-full h-full object-cover filter sepia-[0.1]"
                onError={(e) => {
                  // Fallback if image isn't uploaded yet
                  (e.target as HTMLImageElement).src = 'https://placehold.co/400x300/e7e5e4/a8a29e?text=Upload+Photo';
                }}
              />
            </div>
            <p className="font-handwriting text-stone-700 font-medium text-center font-serif italic leading-snug text-sm">
              {note.text}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};