import { motion } from 'motion/react';
import { Clock, Users, Menu, X } from 'lucide-react';

interface LiveQueueTrackerProps {
  merchantName: string;
  queuePosition: number;
  totalInQueue: number;
  estimatedMinutes: number;
  onViewMenu: () => void;
  onLeaveQueue: () => void;
}

export function LiveQueueTracker({
  merchantName,
  queuePosition,
  totalInQueue,
  estimatedMinutes,
  onViewMenu,
  onLeaveQueue
}: LiveQueueTrackerProps) {
  // Calculate progress for the circular ring (inverse - as position decreases, progress increases)
  const progressPercentage = ((totalInQueue - queuePosition) / totalInQueue) * 100;
  const circumference = 2 * Math.PI * 140; // radius = 140
  const strokeDashoffset = circumference - (progressPercentage / 100) * circumference;

  return (
    <div className="min-h-screen bg-gradient-to-b from-[#F8FAFC] to-white relative overflow-hidden">
      {/* Animated Background Glow */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut"
          }}
          className="absolute top-1/3 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-[#4F46E5] rounded-full blur-[120px]"
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.08, 0.12, 0.08],
          }}
          transition={{
            duration: 5,
            repeat: Infinity,
            ease: "easeInOut",
            delay: 0.5
          }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-[#10B981] rounded-full blur-[100px]"
        />
      </div>

      {/* Content */}
      <div className="relative z-10 flex flex-col h-screen px-6 pt-16 pb-8">
        {/* Top Section */}
        <div className="text-center mb-12">
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 px-4 py-2 bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-full"
            style={{ backdropFilter: 'blur(20px)' }}
          >
            <div className="w-2 h-2 bg-[#10B981] rounded-full animate-pulse" />
            <span className="text-sm text-[#64748B]">You are in line for</span>
          </motion.div>
          <motion.h1
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="text-xl font-semibold text-[#0F172A] mt-3"
          >
            {merchantName}
          </motion.h1>
        </div>

        {/* Centerpiece - Massive Queue Number with Circular Progress */}
        <div className="flex-1 flex items-center justify-center">
          <div className="relative">
            {/* Outer Glowing Rings */}
            <motion.div
              animate={{
                scale: [1, 1.1, 1],
                opacity: [0.3, 0.5, 0.3],
              }}
              transition={{
                duration: 3,
                repeat: Infinity,
                ease: "easeInOut"
              }}
              className="absolute inset-0 rounded-full"
              style={{
                width: '400px',
                height: '400px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(79, 70, 229, 0.2) 0%, transparent 70%)',
              }}
            />

            <motion.div
              animate={{
                scale: [1.1, 1, 1.1],
                opacity: [0.4, 0.6, 0.4],
              }}
              transition={{
                duration: 2.5,
                repeat: Infinity,
                ease: "easeInOut",
                delay: 0.3
              }}
              className="absolute inset-0 rounded-full"
              style={{
                width: '360px',
                height: '360px',
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)',
                background: 'radial-gradient(circle, rgba(16, 185, 129, 0.15) 0%, transparent 70%)',
              }}
            />

            {/* SVG Circular Progress Bar */}
            <svg className="w-80 h-80 -rotate-90" viewBox="0 0 320 320">
              {/* Background Circle */}
              <circle
                cx="160"
                cy="160"
                r="140"
                stroke="#E2E8F0"
                strokeWidth="8"
                fill="none"
                opacity="0.3"
              />
              
              {/* Progress Circle */}
              <motion.circle
                cx="160"
                cy="160"
                r="140"
                stroke="url(#gradient)"
                strokeWidth="8"
                fill="none"
                strokeLinecap="round"
                initial={{ strokeDashoffset: circumference }}
                animate={{ strokeDashoffset }}
                transition={{ duration: 1, ease: "easeOut" }}
                strokeDasharray={circumference}
              />

              {/* Gradient Definition */}
              <defs>
                <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#4F46E5" />
                  <stop offset="50%" stopColor="#6366F1" />
                  <stop offset="100%" stopColor="#10B981" />
                </linearGradient>
                
                {/* Glow Effect */}
                <filter id="glow">
                  <feGaussianBlur stdDeviation="4" result="coloredBlur"/>
                  <feMerge>
                    <feMergeNode in="coloredBlur"/>
                    <feMergeNode in="SourceGraphic"/>
                  </feMerge>
                </filter>
              </defs>
            </svg>

            {/* Central Content */}
            <div className="absolute inset-0 flex flex-col items-center justify-center">
              {/* Massive Queue Number */}
              <motion.div
                key={queuePosition}
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                className="text-center"
              >
                <div 
                  className="font-black text-[#4F46E5] tabular-nums leading-none mb-3"
                  style={{ 
                    fontSize: '140px',
                    letterSpacing: '-0.05em',
                    textShadow: '0 4px 20px rgba(79, 70, 229, 0.3)'
                  }}
                >
                  {String(queuePosition).padStart(2, '0')}
                </div>
                <div className="text-base text-[#64748B] font-medium">
                  {queuePosition === 1 ? 'Person' : 'People'} ahead of you
                </div>
              </motion.div>
            </div>
          </div>
        </div>

        {/* Live ETA Card */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mb-8"
        >
          <div 
            className="bg-white/70 backdrop-blur-2xl border-[0.54px] border-[#E2E8F0] rounded-3xl p-6 shadow-xl"
            style={{ backdropFilter: 'blur(40px)' }}
          >
            <div className="flex items-center justify-center gap-4">
              <motion.div
                animate={{
                  rotate: [0, 360],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "linear"
                }}
                className="p-3 rounded-2xl bg-gradient-to-br from-[#4F46E5] to-[#6366F1]"
              >
                <Clock className="w-6 h-6 text-white" />
              </motion.div>
              
              <div>
                <div className="text-sm text-[#64748B] mb-0.5">Live ETA</div>
                <div className="text-3xl font-bold text-[#0F172A]">
                  {estimatedMinutes} <span className="text-xl text-[#64748B]">Mins</span>
                </div>
              </div>

              <motion.div
                animate={{
                  scale: [1, 1.2, 1],
                }}
                transition={{
                  duration: 2,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
                className="ml-auto"
              >
                <div className="flex items-center gap-1.5 px-3 py-1.5 bg-emerald-100 rounded-full">
                  <Users className="w-3.5 h-3.5 text-[#10B981]" />
                  <span className="text-xs font-semibold text-[#10B981]">{totalInQueue} in queue</span>
                </div>
              </motion.div>
            </div>
          </div>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
          className="space-y-3"
        >
          {/* View Menu Button - Outlined */}
          <button
            onClick={onViewMenu}
            className="w-full bg-white border-2 border-[#4F46E5] text-[#4F46E5] rounded-2xl py-4 px-6 font-semibold hover:bg-[#4F46E5] hover:text-white transition-all flex items-center justify-center gap-2 shadow-sm"
          >
            <Menu className="w-5 h-5" />
            View Menu
          </button>

          {/* Leave Queue Button - Ghost with Red */}
          <button
            onClick={onLeaveQueue}
            className="w-full bg-transparent text-[#EF4444] rounded-2xl py-4 px-6 font-semibold hover:bg-red-50 transition-all flex items-center justify-center gap-2"
          >
            <X className="w-5 h-5" />
            Leave Queue
          </button>
        </motion.div>
      </div>
    </div>
  );
}