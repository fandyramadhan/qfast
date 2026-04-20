import { ArrowLeft, Users, Clock, MapPin, X, CheckCircle2 } from 'lucide-react';
import { motion } from 'motion/react';

interface ActiveQueueScreenProps {
  onBack: () => void;
  onLeaveQueue: () => void;
}

export function ActiveQueueScreen({ onBack, onLeaveQueue }: ActiveQueueScreenProps) {
  const queuePosition = 3;
  const totalInQueue = 8;
  const estimatedTime = 8;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-24 rounded-b-[2.5rem]">
        <div className="flex items-center justify-between mb-8">
          <button 
            onClick={onBack}
            className="p-3 bg-white/20 backdrop-blur-md rounded-2xl hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <div className="flex items-center gap-2 px-4 py-2 bg-emerald-500/90 backdrop-blur-sm rounded-full">
            <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
            <span className="text-white text-sm font-medium">Active</span>
          </div>
        </div>

        <div className="text-center">
          <div className="text-indigo-200 text-sm mb-2">You're in queue at</div>
          <h1 className="text-2xl font-bold text-white mb-3">Starbucks Downtown</h1>
          <div className="flex items-center justify-center gap-2 text-indigo-200">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Main Street, 123</span>
          </div>
        </div>
      </div>

      {/* Main Queue Position Card */}
      <div className="px-6 -mt-16">
        <motion.div 
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="bg-white rounded-[2.5rem] p-8 shadow-2xl shadow-indigo-500/20 border-[0.54px] border-[#E2E8F0]"
        >
          <div className="text-center">
            <div className="text-sm text-[#64748B] mb-3">Your Position</div>
            
            {/* Position Circle */}
            <div className="relative inline-flex items-center justify-center mb-6">
              <svg className="w-48 h-48 -rotate-90">
                <circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="#E2E8F0"
                  strokeWidth="12"
                  fill="none"
                />
                <motion.circle
                  cx="96"
                  cy="96"
                  r="88"
                  stroke="url(#gradient)"
                  strokeWidth="12"
                  fill="none"
                  strokeLinecap="round"
                  initial={{ strokeDashoffset: 553 }}
                  animate={{ strokeDashoffset: 553 - (553 * ((totalInQueue - queuePosition) / totalInQueue)) }}
                  transition={{ duration: 1, ease: "easeOut" }}
                  strokeDasharray="553"
                />
                <defs>
                  <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#4F46E5" />
                    <stop offset="100%" stopColor="#10B981" />
                  </linearGradient>
                </defs>
              </svg>
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="text-6xl font-bold text-[#4F46E5] mb-1">#{queuePosition}</div>
                <div className="text-sm text-[#64748B]">of {totalInQueue}</div>
              </div>
            </div>

            <div className="mb-6">
              <div className="text-sm text-[#64748B] mb-1">Estimated Wait Time</div>
              <div className="text-3xl font-bold text-[#0F172A]">{estimatedTime} min</div>
            </div>

            {/* Status Message */}
            <div className="bg-gradient-to-br from-indigo-50 to-emerald-50 rounded-2xl p-4 mb-6">
              <div className="flex items-center justify-center gap-2 text-[#4F46E5]">
                <CheckCircle2 className="w-5 h-5" />
                <span className="font-medium">We'll notify you when it's your turn</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Queue Stats */}
        <div className="grid grid-cols-2 gap-4 mt-6">
          <div className="bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl p-4" style={{ backdropFilter: 'blur(20px)' }}>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-indigo-100">
                <Users className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div>
                <div className="text-sm text-[#64748B]">Ahead of You</div>
                <div className="text-2xl font-bold text-[#0F172A]">{queuePosition - 1}</div>
              </div>
            </div>
          </div>

          <div className="bg-white/60 backdrop-blur-xl border border-white/20 rounded-2xl p-4" style={{ backdropFilter: 'blur(20px)' }}>
            <div className="flex items-center gap-3">
              <div className="p-2.5 rounded-xl bg-emerald-100">
                <Clock className="w-5 h-5 text-[#10B981]" />
              </div>
              <div>
                <div className="text-sm text-[#64748B]">Joined At</div>
                <div className="text-xl font-bold text-[#0F172A]">2:45 PM</div>
              </div>
            </div>
          </div>
        </div>

        {/* Leave Queue Button */}
        <button 
          onClick={onLeaveQueue}
          className="w-full mt-6 bg-white border-2 border-[#EF4444] text-[#EF4444] rounded-2xl py-4 px-6 font-semibold hover:bg-[#EF4444] hover:text-white transition-all flex items-center justify-center gap-2"
        >
          <X className="w-5 h-5" />
          Leave Queue
        </button>
      </div>

      <div className="h-24" />
    </div>
  );
}