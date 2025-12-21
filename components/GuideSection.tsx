import React from 'react';
import { HouseTip } from '../types';
import { Coffee, Trash2, Thermometer, Wind, MonitorPlay, Droplets, Pizza, Monitor } from 'lucide-react';
import { motion } from 'framer-motion';
import ReactMarkdown from 'react-markdown';

const TIPS: HouseTip[] = [
  { id: '1', title: 'Morning Coffee', description: 'There are several coffeeshops nearby (ask the concierge) but I like [Beaga](https://maps.app.goo.gl/7a57s8Y12PvGzveh7).', icon: 'coffee' },
  { id: '3', title: 'Thermostat', description: 'Located in the hallway. Just turn the ring to adjust.', icon: 'thermostat' },
  { id: '5', title: 'Entertainment', description: 'Smart TV has Netflix logged in. Just select the "Guest" profile.', icon: 'wifi' }, // Using wifi icon for entertainment as fallback
  { id: '6', title: 'Plants', description: 'The plant outside likes a little water sometimes. Otherwise, don’t worry!', icon: 'heart' },
  { id: '7', title: 'Best Pizza', description: '[Positano](https://maps.app.goo.gl/kG2NzQPAzc8bjNQF9) is the best pizza place around, you have to try it!', icon: 'pizza' },
  { id: '8', title: 'Office Setup', description: 'I have a small office setup in the guest room. You can use it if you need to work from home.', icon: 'monitor' },
];

const IconMap: Record<string, React.ReactNode> = {
  coffee: <Coffee size={20} />,
  trash: <Trash2 size={20} />,
  thermostat: <Thermometer size={20} />,
  wind: <Wind size={20} />,
  wifi: <MonitorPlay size={20} />,
  heart: <Droplets size={20} />,
  pizza: <Pizza size={20} />,
  monitor: <Monitor size={20} />
};

export const GuideSection: React.FC = () => {
  return (
    <section className="py-12">
      <h2 className="font-serif text-3xl text-stone-800 mb-8 text-center">Apartment Guide</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-6">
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
            <div className="text-stone-600 text-sm leading-relaxed [&_a]:text-rose-500 [&_a]:underline [&_a]:font-medium">
              <ReactMarkdown
                components={{
                  a: (props) => <a {...props} target="_blank" rel="noopener noreferrer" />
                }}
              >
                {tip.description}
              </ReactMarkdown>
            </div>
          </motion.div>
        ))}
      </div>
    </section>
  );
};