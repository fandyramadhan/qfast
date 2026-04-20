import { User, Bell, Globe, HelpCircle, Shield, LogOut, ChevronRight, Palette } from 'lucide-react';
import type { LucideIcon } from 'lucide-react';

interface ProfileScreenProps {
  onNavigateToLibrary?: () => void;
  onNavigateToPersonalInfo?: () => void;
  onNavigateToNotifications?: () => void;
  onNavigateToLanguage?: () => void;
  onNavigateToPrivacySecurity?: () => void;
  onNavigateToHelpCenter?: () => void;
  onSignOut?: () => void;
}

interface SettingsItem {
  icon: LucideIcon;
  label: string;
  value: string;
  onClick?: () => void;
}

interface SettingsGroup {
  title: string;
  items: SettingsItem[];
}

export function ProfileScreen({ 
  onNavigateToLibrary,
  onNavigateToPersonalInfo,
  onNavigateToNotifications,
  onNavigateToLanguage,
  onNavigateToPrivacySecurity,
  onNavigateToHelpCenter,
  onSignOut,
}: ProfileScreenProps) {
  const handleSignOut = () => {
    if (confirm('Are you sure you want to sign out?')) {
      if (onSignOut) {
        onSignOut();
      }
    }
  };

  const settingsGroups: SettingsGroup[] = [
    {
      title: 'Account',
      items: [
        { icon: User, label: 'Personal Information', value: 'Edit Profile', onClick: onNavigateToPersonalInfo },
        { icon: Bell, label: 'Notifications', value: 'Manage', onClick: onNavigateToNotifications },
      ],
    },
    {
      title: 'Preferences',
      items: [
        { icon: Globe, label: 'Language', value: 'English', onClick: onNavigateToLanguage },
        { icon: Shield, label: 'Privacy & Security', value: 'Settings', onClick: onNavigateToPrivacySecurity },
      ],
    },
    {
      title: 'Support',
      items: [
        { icon: HelpCircle, label: 'Help Center', value: '', onClick: onNavigateToHelpCenter },
        { icon: Palette, label: 'Library Component', value: 'Design System', onClick: onNavigateToLibrary },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] pb-24">
      {/* Header */}
      <div className="bg-gradient-to-br from-[#4F46E5] to-[#6366F1] px-6 pt-12 pb-20 rounded-b-[2.5rem]">
        <h1 className="text-3xl font-bold text-white mb-8">Profile</h1>
        
        {/* User Info Card */}
        <div className="bg-white/20 backdrop-blur-xl rounded-2xl p-5 border-[0.54px] border-[#E2E8F0]">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-white/30 to-white/10 flex items-center justify-center">
              <User className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-white mb-1">Alex Johnson</h2>
              <p className="text-indigo-200 text-sm">alex.johnson@email.com</p>
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="px-6 -mt-10">
        <div className="bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl p-5 mb-6" style={{ backdropFilter: 'blur(20px)' }}>
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-2xl font-bold text-[#4F46E5] mb-1">24</div>
              <div className="text-xs text-[#64748B]">Queues Joined</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#10B981] mb-1">3.5h</div>
              <div className="text-xs text-[#64748B]">Time Saved</div>
            </div>
            <div>
              <div className="text-2xl font-bold text-[#0F172A] mb-1">98%</div>
              <div className="text-xs text-[#64748B]">Completion</div>
            </div>
          </div>
        </div>

        {/* Settings Groups */}
        <div className="space-y-6">
          {settingsGroups.map((group, groupIndex) => (
            <div key={groupIndex}>
              <h3 className="text-sm font-semibold text-[#64748B] mb-3 px-1">{group.title}</h3>
              <div className="bg-white/60 backdrop-blur-xl border-[0.54px] border-[#E2E8F0] rounded-2xl overflow-hidden" style={{ backdropFilter: 'blur(20px)' }}>
                {group.items.map((item, itemIndex) => {
                  const Icon = item.icon;
                  return (
                    <button
                      key={itemIndex}
                      className={`w-full flex items-center gap-4 p-4 hover:bg-white/50 transition-all ${
                        itemIndex < group.items.length - 1 ? 'border-b border-[#E2E8F0]' : ''
                      }`}
                      onClick={item.onClick}
                    >
                      <div className="p-2.5 rounded-xl bg-indigo-100">
                        <Icon className="w-5 h-5 text-[#4F46E5]" />
                      </div>
                      <div className="flex-1 text-left">
                        <div className="font-medium text-[#0F172A]">{item.label}</div>
                        {item.value && (
                          <div className="text-sm text-[#64748B] mt-0.5">{item.value}</div>
                        )}
                      </div>
                      <ChevronRight className="w-5 h-5 text-[#94A3B8]" />
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>

        {/* Logout Button */}
        <button className="w-full mt-6 bg-white border border-[#E2E8F0] text-[#EF4444] rounded-2xl py-4 px-6 font-semibold hover:bg-red-50 transition-all flex items-center justify-center gap-2" onClick={handleSignOut}>
          <LogOut className="w-5 h-5" />
          Sign Out
        </button>

        {/* Version Info */}
        <div className="text-center mt-8 text-sm text-[#94A3B8]">
          Q-FAST v1.0.0
        </div>
      </div>
    </div>
  );
}