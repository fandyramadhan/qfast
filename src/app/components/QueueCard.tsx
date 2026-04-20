import { Clock, Users, MapPin } from 'lucide-react';

interface QueueCardProps {
  name: string;
  location: string;
  waitTime: string;
  peopleInQueue: number;
  isActive?: boolean;
  onClick?: () => void;
}

export function QueueCard({ name, location, waitTime, peopleInQueue, isActive, onClick }: QueueCardProps) {
  return (
    <div 
      onClick={onClick}
      className={`relative overflow-hidden rounded-3xl p-6 transition-all duration-300 cursor-pointer ${
        isActive 
          ? 'bg-gradient-to-br from-[#4F46E5] to-[#6366F1] text-white shadow-xl shadow-indigo-500/30' 
          : 'bg-white/60 backdrop-blur-xl border border-white/20 hover:shadow-lg hover:shadow-indigo-500/10'
      }`}
      style={{
        backdropFilter: !isActive ? 'blur(20px)' : undefined,
      }}
    >
      {/* Glassmorphism overlay */}
      {!isActive && (
        <div className="absolute inset-0 bg-gradient-to-br from-white/40 to-white/10 pointer-events-none" />
      )}
      
      <div className="relative z-10">
        <div className="flex items-start justify-between mb-4">
          <div className="flex-1">
            <h3 className={`text-lg font-semibold mb-1 ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>
              {name}
            </h3>
            <div className={`flex items-center gap-1.5 text-sm ${isActive ? 'text-indigo-100' : 'text-[#64748B]'}`}>
              <MapPin className="w-3.5 h-3.5" />
              <span>{location}</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl ${
            isActive ? 'bg-white/20 backdrop-blur-sm' : 'bg-[#F8FAFC]'
          }`}>
            <div className={`p-2 rounded-xl ${isActive ? 'bg-white/20' : 'bg-indigo-100'}`}>
              <Clock className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#4F46E5]'}`} />
            </div>
            <div>
              <div className={`text-xs ${isActive ? 'text-indigo-100' : 'text-[#64748B]'}`}>Wait time</div>
              <div className={`font-semibold ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>{waitTime}</div>
            </div>
          </div>

          <div className={`flex items-center gap-2 px-4 py-3 rounded-2xl ${
            isActive ? 'bg-white/20 backdrop-blur-sm' : 'bg-[#F8FAFC]'
          }`}>
            <div className={`p-2 rounded-xl ${isActive ? 'bg-white/20' : 'bg-emerald-100'}`}>
              <Users className={`w-4 h-4 ${isActive ? 'text-white' : 'text-[#10B981]'}`} />
            </div>
            <div>
              <div className={`text-xs ${isActive ? 'text-indigo-100' : 'text-[#64748B]'}`}>In queue</div>
              <div className={`font-semibold ${isActive ? 'text-white' : 'text-[#0F172A]'}`}>{peopleInQueue}</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
