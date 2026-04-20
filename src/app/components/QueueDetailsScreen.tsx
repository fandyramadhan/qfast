import { ArrowLeft, Users, Clock, MapPin, Share2, Bell } from 'lucide-react';
import { motion } from 'motion/react';

interface QueueDetailsScreenProps {
  onBack: () => void;
  onJoinQueue: () => void;
}

export function QueueDetailsScreen({ onBack, onJoinQueue }: QueueDetailsScreenProps) {
  const progressPercentage = 45;

  return (
    <div className="min-h-screen bg-[#F8FAFC]">
      {/* Header */}
      <div className="relative bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-32 rounded-b-[2.5rem]">
        <div className="flex items-center justify-between mb-6">
          <button 
            onClick={onBack}
            className="p-3 bg-white/20 backdrop-blur-md rounded-2xl hover:bg-white/30 transition-all"
          >
            <ArrowLeft className="w-6 h-6 text-white" />
          </button>
          <button className="p-3 bg-white/20 backdrop-blur-md rounded-2xl hover:bg-white/30 transition-all">
            <Share2 className="w-6 h-6 text-white" />
          </button>
        </div>

        <div className="text-center">
          <h1 className="text-2xl font-bold text-white mb-2">Starbucks Downtown</h1>
          <div className="flex items-center justify-center gap-2 text-indigo-200">
            <MapPin className="w-4 h-4" />
            <span className="text-sm">Main Street, 123 - 0.5 km away</span>
          </div>
        </div>
      </div>

      {/* Main Content Card */}
      <div className="px-6 -mt-24">
        <motion.div 
          initial={{ y: 20, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="bg-white/70 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-3xl p-6 shadow-xl"
          style={{ backdropFilter: 'blur(20px)' }}
        >
          {/* Current Status */}
          <div className="text-center mb-8">
            <div className="text-sm text-[#64748B] mb-2">Current Wait Time</div>
            <div className="text-5xl font-bold text-[#4F46E5] mb-1">12</div>
            <div className="text-lg text-[#64748B]">minutes</div>
          </div>

          {/* Progress Bar */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <span className="text-sm text-[#64748B]">Queue Progress</span>
              <span className="text-sm font-semibold text-[#4F46E5]">{progressPercentage}%</span>
            </div>
            <div className="h-3 bg-[#E2E8F0] rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className="h-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] rounded-full"
              />
            </div>
          </div>

          {/* Stats Grid */}
          <div className="grid grid-cols-2 gap-4 mb-6">
            <div className="bg-[#F8FAFC] rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2.5 rounded-xl bg-indigo-100">
                  <Users className="w-5 h-5 text-[#4F46E5]" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#0F172A] mb-1">8</div>
              <div className="text-xs text-[#64748B]">People in Queue</div>
            </div>

            <div className="bg-[#F8FAFC] rounded-2xl p-4 text-center">
              <div className="flex items-center justify-center mb-2">
                <div className="p-2.5 rounded-xl bg-emerald-100">
                  <Clock className="w-5 h-5 text-[#10B981]" />
                </div>
              </div>
              <div className="text-2xl font-bold text-[#0F172A] mb-1">3</div>
              <div className="text-xs text-[#64748B]">Avg. Service Time</div>
            </div>
          </div>

          {/* Join Queue Button */}
          <button 
            onClick={onJoinQueue}
            className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-2xl py-4 px-6 font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all"
          >
            Join Queue Now
          </button>
        </motion.div>

        {/* Queue Information */}
        <div className="mt-6 bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-3xl p-6" style={{ backdropFilter: 'blur(20px)' }}>
          <h3 className="font-semibold text-[#0F172A] mb-4">Queue Information</h3>
          
          <div className="space-y-4">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-indigo-100 mt-0.5">
                <Clock className="w-4 h-4 text-[#4F46E5]" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-[#0F172A] mb-1">Operating Hours</div>
                <div className="text-sm text-[#64748B]">Monday - Friday: 8:00 AM - 8:00 PM</div>
                <div className="text-sm text-[#64748B]">Saturday - Sunday: 9:00 AM - 6:00 PM</div>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <div className="p-2 rounded-xl bg-emerald-100 mt-0.5">
                <Bell className="w-4 h-4 text-[#10B981]" />
              </div>
              <div className="flex-1">
                <div className="font-medium text-[#0F172A] mb-1">Notifications</div>
                <div className="text-sm text-[#64748B]">Get notified when it's almost your turn</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="h-24" />
    </div>
  );
}