import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Minus, Users, Clock } from 'lucide-react';

interface BottomSheetConfirmProps {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: (partySize: number) => void;
}

export function BottomSheetConfirm({ isOpen, onClose, onConfirm }: BottomSheetConfirmProps) {
  const [partySize, setPartySize] = useState(2);

  const handleIncrement = () => {
    if (partySize < 20) {
      setPartySize(partySize + 1);
    }
  };

  const handleDecrement = () => {
    if (partySize > 1) {
      setPartySize(partySize - 1);
    }
  };

  const handleConfirm = () => {
    onConfirm(partySize);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40"
            style={{ backdropFilter: 'blur(8px)' }}
          />

          {/* Bottom Sheet */}
          <motion.div
            initial={{ y: '100%' }}
            animate={{ y: 0 }}
            exit={{ y: '100%' }}
            transition={{ type: 'spring', damping: 30, stiffness: 300 }}
            className="fixed bottom-0 left-0 right-0 z-50"
          >
            <div className="max-w-md mx-auto">
              <div className="bg-white rounded-t-[2.5rem] px-6 pt-4 pb-8 shadow-2xl">
                {/* Drag Handle */}
                <div className="flex justify-center mb-8">
                  <div className="w-12 h-1.5 bg-[#E2E8F0] rounded-full" />
                </div>

                {/* Content */}
                <div className="space-y-10">
                  {/* Party Size Section */}
                  <div className="text-center">
                    <div className="flex items-center justify-center gap-2 mb-6">
                      <Users className="w-5 h-5 text-[#4F46E5]" />
                      <h2 className="text-lg font-semibold text-[#0F172A]">Party Size</h2>
                    </div>

                    {/* Counter */}
                    <div className="flex items-center justify-center gap-6 mb-8">
                      {/* Decrement Button */}
                      <button
                        onClick={handleDecrement}
                        disabled={partySize <= 1}
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-lg ${
                          partySize <= 1
                            ? 'bg-[#F1F5F9] text-[#CBD5E1] cursor-not-allowed'
                            : 'bg-white border-2 border-[#E2E8F0] text-[#4F46E5] hover:border-[#4F46E5] hover:shadow-xl active:scale-95'
                        }`}
                      >
                        <Minus className="w-7 h-7" strokeWidth={3} />
                      </button>

                      {/* Party Size Display */}
                      <div className="relative">
                        <motion.div
                          key={partySize}
                          initial={{ scale: 0.8, opacity: 0 }}
                          animate={{ scale: 1, opacity: 1 }}
                          transition={{ type: 'spring', stiffness: 500, damping: 25 }}
                          className="text-8xl font-bold text-[#4F46E5] tabular-nums"
                        >
                          {partySize}
                        </motion.div>
                        <div className="absolute -bottom-2 left-1/2 transform -translate-x-1/2 text-sm text-[#64748B] whitespace-nowrap">
                          {partySize === 1 ? 'person' : 'people'}
                        </div>
                      </div>

                      {/* Increment Button */}
                      <button
                        onClick={handleIncrement}
                        disabled={partySize >= 20}
                        className={`w-16 h-16 rounded-2xl flex items-center justify-center transition-all shadow-lg ${
                          partySize >= 20
                            ? 'bg-[#F1F5F9] text-[#CBD5E1] cursor-not-allowed'
                            : 'bg-gradient-to-br from-[#4F46E5] to-[#6366F1] text-white hover:shadow-xl hover:shadow-indigo-500/30 active:scale-95'
                        }`}
                      >
                        <Plus className="w-7 h-7" strokeWidth={3} />
                      </button>
                    </div>
                  </div>

                  {/* Estimated Call Time */}
                  <div className="bg-gradient-to-br from-indigo-50 to-white rounded-2xl p-6 border border-indigo-100">
                    <div className="flex items-center justify-center gap-3">
                      <div className="p-2.5 rounded-xl bg-white shadow-sm">
                        <Clock className="w-5 h-5 text-[#4F46E5]" />
                      </div>
                      <div className="text-center">
                        <div className="text-sm text-[#64748B] mb-0.5">Estimated call time</div>
                        <div className="text-2xl font-bold text-[#0F172A]">14:30 PM</div>
                      </div>
                    </div>
                  </div>

                  {/* Confirm Button */}
                  <button
                    onClick={handleConfirm}
                    className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-2xl py-5 px-6 font-bold text-lg shadow-xl shadow-indigo-500/40 hover:shadow-2xl hover:shadow-indigo-500/50 transition-all active:scale-[0.98]"
                  >
                    Confirm & Get Ticket
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );
}
