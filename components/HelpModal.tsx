import React from 'react';
import { X, HelpCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface HelpModalProps {
  isOpen: boolean;
  onClose: () => void;
  title: string;
  instructions: string;
}

const HelpModal: React.FC<HelpModalProps> = ({ isOpen, onClose, title, instructions }) => {
  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
          <motion.div 
            initial={{ opacity: 0 }} 
            animate={{ opacity: 1 }} 
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/60 backdrop-blur-sm" 
          />
          <motion.div 
            initial={{ scale: 0.9, opacity: 0, y: 20 }} 
            animate={{ scale: 1, opacity: 1, y: 0 }} 
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            className="bg-white text-slate-900 rounded-2xl shadow-2xl w-full max-w-md relative overflow-hidden"
          >
            <div className="bg-indigo-600 p-6 flex justify-between items-center">
                <h3 className="text-white font-bold text-xl flex items-center gap-2">
                    <HelpCircle size={24} /> How to Play
                </h3>
                <button onClick={onClose} className="text-white/70 hover:text-white transition-colors">
                    <X size={24} />
                </button>
            </div>
            <div className="p-8">
                <h4 className="font-black text-lg uppercase tracking-wide text-indigo-900 mb-4">{title}</h4>
                <div className="text-slate-600 leading-relaxed text-base whitespace-pre-wrap">
                    {instructions}
                </div>
                <button onClick={onClose} className="w-full mt-8 py-3 bg-indigo-100 hover:bg-indigo-200 text-indigo-700 font-bold rounded-xl transition-colors">
                    Got it!
                </button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default HelpModal;