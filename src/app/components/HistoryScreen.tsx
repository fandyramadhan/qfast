import {
  Clock,
  MapPin,
  CheckCircle2,
  XCircle,
  ChevronRight,
} from "lucide-react";
import { motion } from "motion/react";

interface HistoryScreenProps {
  onSelectHistory?: (id: string) => void;
}

export function HistoryScreen({ onSelectHistory }: HistoryScreenProps) {
  const historyItems = [
    {
      id: "1",
      name: "Starbucks Downtown",
      location: "Main Street, 123",
      date: "March 11, 2026",
      time: "2:30 PM",
      waitTime: "12 min",
      status: "completed",
    },
    {
      id: "2",
      name: "City Hall Services",
      location: "Government District",
      date: "March 10, 2026",
      time: "10:15 AM",
      waitTime: "25 min",
      status: "completed",
    },
    {
      id: "3",
      name: "Medical Center Lab",
      location: "Healthcare Plaza",
      date: "March 8, 2026",
      time: "4:45 PM",
      waitTime: "8 min",
      status: "cancelled",
    },
    {
      id: "4",
      name: "DMV Office",
      location: "Downtown Center",
      date: "March 5, 2026",
      time: "9:00 AM",
      waitTime: "45 min",
      status: "completed",
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-8 rounded-b-[2.5rem]">
        <h1 className="text-3xl font-bold text-white mb-1">History</h1>
        <p className="text-indigo-200 text-sm">Your queue activity</p>
      </div>

      {/* Stats Summary */}
      <div className="px-6 mt-6">
        <div
          className="bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl p-5"
          style={{ backdropFilter: "blur(20px)" }}>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[#4F46E5]">24</div>
              <div className="text-xs text-[#64748B] mt-1">Total Queues</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#10B981]">22</div>
              <div className="text-xs text-[#64748B] mt-1">Completed</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#0F172A]">3.5h</div>
              <div className="text-xs text-[#64748B] mt-1">Time Saved</div>
            </div>
          </div>
        </div>
      </div>

      {/* History List */}
      <div className="px-6 mt-6">
        <h2 className="text-lg font-semibold text-[#0F172A] mb-4">
          Recent Activity
        </h2>

        <div className="space-y-4">
          {historyItems.map((item, index) => (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              onClick={() => onSelectHistory?.(item.id)}
              className="w-full bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl p-5 hover:shadow-lg hover:border-[#4F46E5]/20 transition-all text-left"
              style={{ backdropFilter: "blur(20px)" }}>
              <div className="flex items-start justify-between mb-3">
                <div className="flex-1">
                  <h3 className="font-semibold text-[#0F172A] mb-1">
                    {item.name}
                  </h3>
                  <div className="flex items-center gap-1.5 text-sm text-[#64748B]">
                    <MapPin className="w-3.5 h-3.5" />
                    <span>{item.location}</span>
                  </div>
                </div>
                <div
                  className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${
                    item.status === "completed"
                      ? "bg-emerald-100 text-[#10B981]"
                      : "bg-red-100 text-[#EF4444]"
                  }`}>
                  {item.status === "completed" ? (
                    <CheckCircle2 className="w-3.5 h-3.5" />
                  ) : (
                    <XCircle className="w-3.5 h-3.5" />
                  )}
                  <span className="text-xs font-medium capitalize">
                    {item.status}
                  </span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-4 text-sm text-[#64748B]">
                  <div className="flex items-center gap-1.5">
                    <Clock className="w-3.5 h-3.5" />
                    <span>{item.waitTime}</span>
                  </div>
                  <span>•</span>
                  <span>{item.date}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="text-sm font-medium text-[#64748B]">
                    {item.time}
                  </div>
                  <ChevronRight className="w-4 h-4 text-[#94A3B8]" />
                </div>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </div>
  );
}
