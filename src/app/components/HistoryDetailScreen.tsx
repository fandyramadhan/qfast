import { motion } from 'motion/react';
import { ArrowLeft, MapPin, Clock, Users, Calendar, Star, CheckCircle, Receipt } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface HistoryDetailScreenProps {
  onBack: () => void;
}

export function HistoryDetailScreen({ onBack }: HistoryDetailScreenProps) {
  const queueData = {
    ticketNumber: 'A-042',
    merchantName: 'Starbucks Downtown',
    merchantImage: 'https://images.unsplash.com/photo-1573840357491-06851c72e0d1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400',
    address: 'Main Street, 123 - Downtown District',
    date: 'March 10, 2026',
    checkInTime: '14:30 PM',
    servedTime: '14:45 PM',
    waitTime: '15 mins',
    partySize: 2,
    status: 'completed',
    rating: 5,
    orderItems: [
      { name: 'Caramel Latte', price: 5.50, quantity: 2 },
      { name: 'Butter Croissant', price: 4.25, quantity: 1 },
    ],
    totalAmount: 15.25,
  };

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-8">
      {/* Header */}
      <div className="bg-white border-b border-[#E2E8F0] px-4 pt-12 pb-4 sticky top-0 z-40">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-2xl bg-[#F8FAFC] flex items-center justify-center hover:bg-[#E2E8F0] transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-[#0F172A]" />
          </button>
          <h1 className="font-bold text-[#0F172A] text-lg">Queue Details</h1>
        </div>
      </div>

      <div className="px-4 py-6 space-y-4">
        {/* Status Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-emerald-50 to-green-50 border-2 border-emerald-200 rounded-3xl p-6"
        >
          <div className="flex items-center gap-4 mb-4">
            <div className="w-14 h-14 rounded-2xl bg-[#10B981] shadow-lg shadow-emerald-500/30 flex items-center justify-center">
              <CheckCircle className="w-8 h-8 text-white" strokeWidth={2.5} />
            </div>
            <div className="flex-1">
              <h2 className="font-bold text-[#0F172A] text-lg mb-1">Completed</h2>
              <p className="text-sm text-[#64748B]">Service completed successfully</p>
            </div>
          </div>

          {/* Ticket Number */}
          <div className="bg-white rounded-2xl p-4 border border-emerald-200">
            <div className="text-xs text-[#64748B] mb-1">Ticket Number</div>
            <div className="text-2xl font-bold text-[#0F172A] tracking-wider">
              {queueData.ticketNumber}
            </div>
          </div>
        </motion.div>

        {/* Merchant Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="bg-white rounded-3xl overflow-hidden shadow-sm border border-[#E2E8F0]"
        >
          {/* Image */}
          <div className="relative h-32 overflow-hidden">
            <ImageWithFallback
              src={queueData.merchantImage}
              alt={queueData.merchantName}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
          </div>

          {/* Content */}
          <div className="p-5">
            <h3 className="font-bold text-[#0F172A] text-lg mb-2">
              {queueData.merchantName}
            </h3>
            <div className="flex items-start gap-2 text-sm text-[#64748B]">
              <MapPin className="w-4 h-4 text-[#4F46E5] mt-0.5 flex-shrink-0" />
              <span>{queueData.address}</span>
            </div>
          </div>
        </motion.div>

        {/* Queue Information */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0]"
        >
          <h3 className="font-bold text-[#0F172A] mb-4">Queue Information</h3>
          
          <div className="space-y-4">
            {/* Date */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F1F5F9] flex items-center justify-center">
                <Calendar className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-[#64748B] mb-0.5">Date</div>
                <div className="font-semibold text-[#0F172A]">{queueData.date}</div>
              </div>
            </div>

            {/* Check-in Time */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F1F5F9] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-[#64748B] mb-0.5">Check-in Time</div>
                <div className="font-semibold text-[#0F172A]">{queueData.checkInTime}</div>
              </div>
            </div>

            {/* Served Time */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F1F5F9] flex items-center justify-center">
                <CheckCircle className="w-5 h-5 text-[#10B981]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-[#64748B] mb-0.5">Served Time</div>
                <div className="font-semibold text-[#0F172A]">{queueData.servedTime}</div>
              </div>
            </div>

            {/* Wait Time */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F1F5F9] flex items-center justify-center">
                <Clock className="w-5 h-5 text-[#F59E0B]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-[#64748B] mb-0.5">Total Wait Time</div>
                <div className="font-semibold text-[#0F172A]">{queueData.waitTime}</div>
              </div>
            </div>

            {/* Party Size */}
            <div className="flex items-center gap-4">
              <div className="w-11 h-11 rounded-2xl bg-[#F1F5F9] flex items-center justify-center">
                <Users className="w-5 h-5 text-[#4F46E5]" />
              </div>
              <div className="flex-1">
                <div className="text-xs text-[#64748B] mb-0.5">Party Size</div>
                <div className="font-semibold text-[#0F172A]">{queueData.partySize} People</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Order Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#F1F5F9] flex items-center justify-center">
              <Receipt className="w-5 h-5 text-[#4F46E5]" />
            </div>
            <h3 className="font-bold text-[#0F172A]">Order Summary</h3>
          </div>

          <div className="space-y-3 mb-4">
            {queueData.orderItems.map((item, index) => (
              <div key={index} className="flex items-center justify-between">
                <div className="flex-1">
                  <div className="font-medium text-[#0F172A]">{item.name}</div>
                  <div className="text-sm text-[#64748B]">Qty: {item.quantity}</div>
                </div>
                <div className="font-semibold text-[#0F172A]">
                  ${(item.price * item.quantity).toFixed(2)}
                </div>
              </div>
            ))}
          </div>

          <div className="h-px bg-[#E2E8F0] my-4" />

          <div className="flex items-center justify-between">
            <span className="font-bold text-[#0F172A]">Total Amount</span>
            <span className="font-bold text-[#4F46E5] text-xl">
              ${queueData.totalAmount.toFixed(2)}
            </span>
          </div>
        </motion.div>

        {/* Rating Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="bg-white rounded-3xl p-6 shadow-sm border border-[#E2E8F0]"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-[#FFF5E6] flex items-center justify-center">
              <Star className="w-5 h-5 text-[#FFA500] fill-[#FFA500]" />
            </div>
            <h3 className="font-bold text-[#0F172A]">Your Rating</h3>
          </div>

          <div className="flex items-center gap-2 mb-3">
            {[1, 2, 3, 4, 5].map((star) => (
              <Star
                key={star}
                className={`w-8 h-8 ${
                  star <= queueData.rating
                    ? 'text-[#FFA500] fill-[#FFA500]'
                    : 'text-[#E2E8F0]'
                }`}
              />
            ))}
          </div>

          <p className="text-sm text-[#64748B]">
            Thank you for rating your experience!
          </p>
        </motion.div>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="space-y-3 pt-2"
        >
          <button className="w-full bg-gradient-to-r from-[#4F46E5] to-[#6366F1] text-white rounded-2xl py-4 px-6 font-semibold shadow-lg shadow-indigo-500/30 hover:shadow-xl hover:shadow-indigo-500/40 transition-all">
            Book Again
          </button>

          <button className="w-full bg-white border-2 border-[#E2E8F0] text-[#0F172A] rounded-2xl py-4 px-6 font-semibold hover:border-[#4F46E5] hover:shadow-lg transition-all">
            Get Receipt
          </button>
        </motion.div>
      </div>
    </div>
  );
}
