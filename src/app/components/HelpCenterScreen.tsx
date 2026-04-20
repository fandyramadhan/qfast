import { ArrowLeft, MessageCircle, Mail, Phone, FileText, Search, ChevronRight } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface HelpCenterScreenProps {
  onBack: () => void;
}

export function HelpCenterScreen({ onBack }: HelpCenterScreenProps) {
  const [searchQuery, setSearchQuery] = useState('');

  const helpOptions = [
    {
      icon: MessageCircle,
      title: 'Live Chat',
      description: 'Chat with our support team',
      action: () => alert('Opening live chat...'),
    },
    {
      icon: Mail,
      title: 'Email Support',
      description: 'Send us an email',
      subtitle: 'support@q-fast.com',
      action: () => window.location.href = 'mailto:support@q-fast.com',
    },
    {
      icon: Phone,
      title: 'Call Us',
      description: 'Speak with our team',
      subtitle: '+1 (555) 123-4567',
      action: () => window.location.href = 'tel:+15551234567',
    },
  ];

  const faqCategories = [
    {
      title: 'Getting Started',
      questions: [
        'How do I create an account?',
        'How to join a queue?',
        'Understanding queue positions',
      ],
    },
    {
      title: 'Queue Management',
      questions: [
        'How to cancel a queue?',
        'What if I miss my turn?',
        'Can I join multiple queues?',
      ],
    },
    {
      title: 'Account & Billing',
      questions: [
        'How to update my profile?',
        'Payment methods',
        'Refund policy',
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-8 rounded-b-[2.5rem]">
        <div className="flex items-center gap-4 mb-6">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Help Center</h1>
        </div>

        {/* Search Bar */}
        <div className="relative">
          <div className="absolute left-4 top-1/2 -translate-y-1/2">
            <Search className="w-5 h-5 text-[#64748B]" />
          </div>
          <input
            type="text"
            placeholder="Search for help..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full pl-12 pr-4 py-3 bg-white rounded-xl focus:outline-none focus:ring-2 focus:ring-white/50 transition-all"
          />
        </div>
      </div>

      {/* Content */}
      <div className="px-6 -mt-2">
        {/* Contact Options */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Contact Us</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
          >
            {helpOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <button
                  key={index}
                  onClick={option.action}
                  className={`w-full p-4 flex items-center gap-4 hover:bg-[#F8FAFC] transition-colors ${
                    index < helpOptions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#4F46E5]" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-[#0F172A]">{option.title}</div>
                    <div className="text-sm text-[#64748B] mt-0.5">{option.description}</div>
                    {option.subtitle && (
                      <div className="text-sm text-[#4F46E5] font-medium mt-1">{option.subtitle}</div>
                    )}
                  </div>
                  <ChevronRight className="w-5 h-5 text-[#94A3B8]" />
                </button>
              );
            })}
          </motion.div>
        </div>

        {/* FAQ Categories */}
        <div>
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Frequently Asked Questions</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="space-y-4"
          >
            {faqCategories.map((category, catIndex) => (
              <div key={catIndex} className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden">
                <div className="p-4 border-b border-[#E2E8F0] bg-[#F8FAFC]">
                  <div className="flex items-center gap-2">
                    <FileText className="w-5 h-5 text-[#4F46E5]" />
                    <h3 className="font-semibold text-[#0F172A]">{category.title}</h3>
                  </div>
                </div>
                {category.questions.map((question, qIndex) => (
                  <button
                    key={qIndex}
                    onClick={() => alert(`Opening: ${question}`)}
                    className={`w-full p-4 flex items-center justify-between hover:bg-[#F8FAFC] transition-colors ${
                      qIndex < category.questions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                    }`}
                  >
                    <span className="text-[#0F172A] text-left">{question}</span>
                    <ChevronRight className="w-5 h-5 text-[#94A3B8] flex-shrink-0 ml-2" />
                  </button>
                ))}
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
