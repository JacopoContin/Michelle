import React, { useState } from 'react';
import { Wifi, MapPin, Copy, Check, Key } from 'lucide-react';
import { motion } from 'framer-motion';

const InfoCard: React.FC<{
  title: string;
  value: string;
  subValue?: string;
  icon: React.ReactNode;
  onCopy?: () => void;
  actionLabel?: string;
}> = ({ title, value, subValue, icon, onCopy, actionLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (onCopy) {
      onCopy();
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      className="bg-white p-6 rounded-2xl shadow-sm border border-stone-100 flex items-start gap-4 transition-all"
    >
      <div className="p-3 bg-rose-50 text-rose-500 rounded-xl">
        {icon}
      </div>
      <div className="flex-1">
        <h3 className="text-stone-500 text-sm font-medium uppercase tracking-wider mb-1">{title}</h3>
        <p className="text-stone-900 font-serif text-xl font-semibold">{value}</p>
        {subValue && <p className="text-stone-400 text-sm mt-1">{subValue}</p>}
      </div>
      {onCopy && (
        <button 
          onClick={handleCopy}
          className="p-2 text-stone-400 hover:text-rose-500 transition-colors"
          title={actionLabel}
        >
          {copied ? <Check size={20} /> : <Copy size={20} />}
        </button>
      )}
    </motion.div>
  );
};

export const InfoSection: React.FC = () => {
  return (
    <section className="py-8 grid grid-cols-1 md:grid-cols-3 gap-6">
      <InfoCard 
        title="Wi-Fi Network"
        value="sercommBA1371"
        subValue="Password: XX6Q3UJKHF3LEC9G"
        icon={<Wifi size={24} />}
        onCopy={() => navigator.clipboard.writeText("XX6Q3UJKHF3LEC9G")}
        actionLabel="Copy Password"
      />
      <InfoCard 
        title="Address"
        value="Carrer de Rocafort 215, Principal 3a"
        subValue="Barcelona, 08029"
        icon={<MapPin size={24} />}
        onCopy={() => navigator.clipboard.writeText("Carrer de Rocafort 215, Principal 3a, Barcelona, 08029")}
        actionLabel="Copy Address"
      />
      <InfoCard 
        title="House Keys"
        value="Pablo has it"
        subValue="JMA for the bottom first, then JIS on top"
        icon={<Key size={24} />}
      />
    </section>
  );
};