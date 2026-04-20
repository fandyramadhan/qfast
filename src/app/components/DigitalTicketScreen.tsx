import { useEffect, useState } from 'react';
import { QRCodeSVG } from 'qrcode.react';
import { motion } from 'motion/react';
import { MapPin, CheckCircle, Users, Hash, User } from 'lucide-react';
import confetti from 'canvas-confetti';

interface DigitalTicketScreenProps {
  ticketNumber: string;
  customerName: string;
  partySize: number;
  merchantName: string;
  onGetDirections: () => void;
  onCancelQueue: () => void;
}

export function DigitalTicketScreen({
  ticketNumber,
  customerName,
  partySize,
  merchantName,
  onGetDirections,
  onCancelQueue
}: DigitalTicketScreenProps) {
  const [showConfetti, setShowConfetti] = useState(false);

  // Trigger confetti animation on mount
  useEffect(() => {
    const timer = setTimeout(() => {
      confetti({
        particleCount: 100,
        spread: 70,
        origin: { y: 0.6 },
        colors: ['#4F46E5', '#6366F1', '#818CF8', '#A5B4FC', '#C7D2FE']
      });
      setShowConfetti(true);
    }, 300);

    return () => clearTimeout(timer);
  }, []);

  // QR code data
  const qrData = JSON.stringify({
    ticket: ticketNumber,
    name: customerName,
    party: partySize,
    merchant: merchantName,
    timestamp: new Date().toISOString()
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50 relative overflow-hidden pt-12 pb-24">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute -top-20 -right-20 w-96 h-96 bg-[#4F46E5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 6,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 1
          }}
          className="absolute -bottom-20 -left-20 w-80 h-80 bg-[#6366F1] rounded-full blur-[100px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 px-6 flex flex-col min-h-screen">
        {/* Success Header */}
        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          className="text-center mb-8"
        >
          <div className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-br from-[#4F46E5] to-[#6366F1] rounded-full mb-4 shadow-2xl shadow-indigo-500/40">
            <CheckCircle className="w-12 h-12 text-white" strokeWidth={2.5} />
          </div>
          <h1 className="text-3xl font-bold text-[#0F172A] mb-2">
            You're All Set!
          </h1>
          <p className="text-[#64748B]">
            Your queue ticket has been confirmed
          </p>
        </motion.div>

        {/* QR Code Card */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="flex-1 flex items-center justify-center mb-8"
        >
          <div className="w-full max-w-sm">
            {/* Modern Scanner Frame */}
            <div className="relative bg-white rounded-[2.5rem] p-8 shadow-2xl border-2 border-indigo-100">
              {/* Corner Brackets - Scanner Frame Effect */}
              <div className="absolute top-6 left-6 w-12 h-12 border-t-4 border-l-4 border-[#4F46E5] rounded-tl-2xl" />
              <div className="absolute top-6 right-6 w-12 h-12 border-t-4 border-r-4 border-[#4F46E5] rounded-tr-2xl" />
              <div className="absolute bottom-6 left-6 w-12 h-12 border-b-4 border-l-4 border-[#4F46E5] rounded-bl-2xl" />
              <div className="absolute bottom-6 right-6 w-12 h-12 border-b-4 border-r-4 border-[#4F46E5] rounded-br-2xl" />

              {/* Scanning Line Animation */}
              <motion.div
                animate={{
                  y: [-10, 240, -10],
                }}
                transition={{
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="absolute left-8 right-8 h-1 bg-gradient-to-r from-transparent via-[#4F46E5] to-transparent opacity-50 rounded-full"
                style={{ filter: 'blur(2px)' }}
              />

              {/* QR Code */}
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ delay: 0.4, type: 'spring', stiffness: 200 }}
                className="bg-white p-6 rounded-2xl relative z-10"
              >
                <QRCodeSVG
                  value={qrData}
                  size={220}
                  level="H"
                  includeMargin={false}
                  className="w-full h-auto"
                  fgColor="#0F172A"
                  bgColor="#FFFFFF"
                />
              </motion.div>

              {/* Ticket Information */}
              <motion.div
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.6 }}
                className="mt-8 space-y-4"
              >
                {/* Ticket Number */}
                <div className="flex items-center justify-center gap-3 bg-gradient-to-r from-indigo-50 to-purple-50 rounded-2xl p-4 border border-indigo-100">
                  <div className="p-2 bg-white rounded-xl shadow-sm">
                    <Hash className="w-5 h-5 text-[#4F46E5]" />
                  </div>
                  <div className="flex-1">
                    <div className="text-xs text-[#64748B] mb-0.5">Ticket Number</div>
                    <div className="text-xl font-bold text-[#0F172A]">{ticketNumber}</div>
                  </div>
                </div>

                {/* Name and Party Size */}
                <div className="grid grid-cols-2 gap-3">
                  {/* Name */}
                  <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-2xl p-4 border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                      <User className="w-4 h-4 text-[#4F46E5]" />
                      <div className="text-xs text-[#64748B]">Name</div>
                    </div>
                    <div className="font-bold text-[#0F172A]">{customerName}</div>
                  </div>

                  {/* Party Size */}
                  <div className="bg-gradient-to-br from-white to-indigo-50/30 rounded-2xl p-4 border border-indigo-100">
                    <div className="flex items-center gap-2 mb-2">
                      <Users className="w-4 h-4 text-[#4F46E5]" />
                      <div className="text-xs text-[#64748B]">Party of</div>
                    </div>
                    <div className="font-bold text-[#0F172A]">{partySize}</div>
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 30, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.8 }}
          className="space-y-4"
        >
          {/* Get Directions Button */}
          <button
            onClick={onGetDirections}
            className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-2xl py-5 px-6 font-bold text-lg shadow-2xl shadow-indigo-500/40 hover:shadow-indigo-500/60 transition-all active:scale-[0.98] flex items-center justify-center gap-3"
          >
            <MapPin className="w-6 h-6" />
            Get Directions
          </button>

          {/* Cancel Queue Link */}
          <button
            onClick={onCancelQueue}
            className="w-full text-[#64748B] text-sm font-medium py-3 hover:text-[#EF4444] transition-colors"
          >
            Cancel Queue
          </button>
        </motion.div>

        {/* Info Text */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          className="mt-6 text-center"
        >
          <p className="text-xs text-[#94A3B8]">
            Show this QR code when you arrive at the venue
          </p>
        </motion.div>
      </div>
    </div>
  );
}