import { ArrowLeft, Bell, Volume2, Vibrate, MessageSquare } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface NotificationScreenProps {
  onBack: () => void;
}

export function NotificationScreen({ onBack }: NotificationScreenProps) {
  const [settings, setSettings] = useState({
    queueUpdates: true,
    promotions: false,
    sound: true,
    vibration: true,
    emailNotifications: true,
    smsNotifications: false,
  });

  const handleToggle = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] });
  };

  const notificationOptions = [
    {
      id: 'queueUpdates',
      icon: Bell,
      title: 'Queue Updates',
      description: 'Get notified when your queue is approaching',
      enabled: settings.queueUpdates,
    },
    {
      id: 'promotions',
      icon: MessageSquare,
      title: 'Promotions & Offers',
      description: 'Receive special offers and promotions',
      enabled: settings.promotions,
    },
    {
      id: 'sound',
      icon: Volume2,
      title: 'Sound',
      description: 'Play notification sounds',
      enabled: settings.sound,
    },
    {
      id: 'vibration',
      icon: Vibrate,
      title: 'Vibration',
      description: 'Vibrate for notifications',
      enabled: settings.vibration,
    },
  ];

  const channelOptions = [
    {
      id: 'emailNotifications',
      title: 'Email Notifications',
      description: 'Receive updates via email',
      enabled: settings.emailNotifications,
    },
    {
      id: 'smsNotifications',
      title: 'SMS Notifications',
      description: 'Receive updates via SMS',
      enabled: settings.smsNotifications,
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-8 rounded-b-[2.5rem]">
        <div className="flex items-center gap-4">
          <button 
            onClick={onBack}
            className="w-10 h-10 rounded-xl bg-white/20 backdrop-blur-xl flex items-center justify-center hover:bg-white/30 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 text-white" />
          </button>
          <h1 className="text-2xl font-bold text-white">Notifications</h1>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-2 px-[24px] pt-[24px] pb-[0px]">
        {/* Notification Types */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Notification Types</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
          >
            {notificationOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div
                  key={option.id}
                  className={`p-4 ${
                    index < notificationOptions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                        <Icon className="w-6 h-6 text-[#4F46E5]" />
                      </div>
                      <div className="flex-1">
                        <div className="font-semibold text-[#0F172A]">{option.title}</div>
                        <div className="text-sm text-[#64748B] mt-0.5">{option.description}</div>
                      </div>
                    </div>
                    <button
                      onClick={() => handleToggle(option.id)}
                      className={`relative w-12 h-7 rounded-full transition-colors ${
                        option.enabled ? 'bg-[#4F46E5]' : 'bg-[#E2E8F0]'
                      }`}
                    >
                      <motion.div
                        animate={{
                          x: option.enabled ? 20 : 0,
                        }}
                        transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                        className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-sm"
                      />
                    </button>
                  </div>
                </div>
              );
            })}
          </motion.div>
        </div>

        {/* Notification Channels */}
        <div>
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Notification Channels</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
          >
            {channelOptions.map((option, index) => (
              <div
                key={option.id}
                className={`p-4 ${
                  index < channelOptions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="font-semibold text-[#0F172A]">{option.title}</div>
                    <div className="text-sm text-[#64748B] mt-0.5">{option.description}</div>
                  </div>
                  <button
                    onClick={() => handleToggle(option.id)}
                    className={`relative w-12 h-7 rounded-full transition-colors ${
                      option.enabled ? 'bg-[#4F46E5]' : 'bg-[#E2E8F0]'
                    }`}
                  >
                    <motion.div
                      animate={{
                        x: option.enabled ? 20 : 0,
                      }}
                      transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                      className="absolute top-0.5 left-0.5 w-6 h-6 bg-white rounded-full shadow-sm"
                    />
                  </button>
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
