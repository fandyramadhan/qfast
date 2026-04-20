import { ArrowLeft, Lock, Eye, Fingerprint, Shield, Key } from 'lucide-react';
import { useState } from 'react';
import { motion } from 'motion/react';

interface PrivacySecurityScreenProps {
  onBack: () => void;
}

export function PrivacySecurityScreen({ onBack }: PrivacySecurityScreenProps) {
  const [settings, setSettings] = useState({
    biometricAuth: true,
    twoFactorAuth: false,
    showActivityStatus: true,
  });

  const handleToggle = (key: string) => {
    setSettings({ ...settings, [key]: !settings[key as keyof typeof settings] });
  };

  const securityOptions = [
    {
      id: 'biometricAuth',
      icon: Fingerprint,
      title: 'Biometric Authentication',
      description: 'Use fingerprint or face recognition',
      enabled: settings.biometricAuth,
    },
    {
      id: 'twoFactorAuth',
      icon: Shield,
      title: 'Two-Factor Authentication',
      description: 'Add an extra layer of security',
      enabled: settings.twoFactorAuth,
    },
    {
      id: 'showActivityStatus',
      icon: Eye,
      title: 'Show Activity Status',
      description: 'Let others see when you\'re active',
      enabled: settings.showActivityStatus,
    },
  ];

  const securityActions = [
    {
      icon: Key,
      title: 'Change Password',
      description: 'Update your account password',
      action: () => alert('Change Password feature coming soon'),
    },
    {
      icon: Lock,
      title: 'Privacy Policy',
      description: 'View our privacy policy',
      action: () => alert('Opening Privacy Policy...'),
    },
    {
      icon: Shield,
      title: 'Data & Privacy',
      description: 'Manage your data and privacy settings',
      action: () => alert('Data & Privacy settings coming soon'),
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
          <h1 className="text-2xl font-bold text-white">Privacy & Security</h1>
        </div>
      </div>

      {/* Content */}
      <div className="-mt-2 p-[24px]">
        {/* Security Settings */}
        <div className="mb-6">
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Security Settings</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
          >
            {securityOptions.map((option, index) => {
              const Icon = option.icon;
              return (
                <div
                  key={option.id}
                  className={`p-4 ${
                    index < securityOptions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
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

        {/* Security Actions */}
        <div>
          <h2 className="text-sm font-semibold text-[#64748B] mb-3 px-1">Security Actions</h2>
          <motion.div 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="bg-white rounded-2xl shadow-sm border-[0.54px] border-[#E2E8F0] overflow-hidden"
          >
            {securityActions.map((action, index) => {
              const Icon = action.icon;
              return (
                <button
                  key={index}
                  onClick={action.action}
                  className={`w-full p-4 flex items-center gap-4 hover:bg-[#F8FAFC] transition-colors ${
                    index < securityActions.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-indigo-100 flex items-center justify-center">
                    <Icon className="w-6 h-6 text-[#4F46E5]" />
                  </div>
                  <div className="flex-1 text-left">
                    <div className="font-semibold text-[#0F172A]">{action.title}</div>
                    <div className="text-sm text-[#64748B] mt-0.5">{action.description}</div>
                  </div>
                  <svg className="w-5 h-5 text-[#94A3B8]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                  </svg>
                </button>
              );
            })}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
