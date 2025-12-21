import React from 'react';
import { HouseTip } from '../types';
import { Coffee, Trash2, Thermometer, Wind, MonitorPlay, Droplets } from 'lucide-react';
import { motion } from 'framer-motion';

const TIPS: HouseTip[] = [
  { id: '1', title: 'Morning Coffee', description: 'We have an Aeropress and grinder setup for you. Beans are in the jar. It makes a fantastic, smooth cup!', icon: 'coffee' },
  { id: '3', title: 'Thermostat', description: 'Located in the hallway. Just turn the ring to adjust.', icon: 'thermostat' },
  { id: '5', title: 'Entertainment', description: 'Smart TV has Netflix logged in. Just select the "Guest" profile.', icon: 'wifi' }, // Using wifi icon for entertainment as fallback
  { id: '6', title: 'Plants', description: 'The plant outside likes a little water sometimes. Otherwise, don’t worry!', icon: 'heart' },
];

const IconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee size={20} />,
  trash: <Trash2 size={20} />,
  thermostat: <Thermometer size={20} />,
  wind: <Wind size={20} />,
  wifi: <MonitorPlay size={20} />,
  heart: <Droplets size={20} />
};

export const GuideSection: React.FC = () => {
  return (
    <section className="py-12">
      <h2 className="font-serif text-3xl text-stone-800 mb-8 text-center">Apartment Guide</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TIPS.map((tip, index) => (
          <motion.div
            key={tip.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            viewport={{ once: true }}
            className="bg-white p-6 rounded-2xl border border-stone-100 shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-3 mb-3">
              <div className="p-2 bg-stone-100 text-stone-600 rounded-lg">
                {IconMap[tip.icon] || <Coffee size={20} />}
              </div>
              <h3 className="font-semibold text-stone-800">{tip.title}</h3>
            </div>
            <p className="text-stone-600 text-sm leading-relaxed">
              {tip.description}
            </p>
          </motion.div>
        ))}
      </div>
    </section>
  );
};