import svgPaths from "../../imports/svg-k1rdyeabdw";

interface BottomNavigationProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNavigation({ activeTab, onTabChange }: BottomNavigationProps) {
  const tabs = [
    { id: 'home', label: 'Home' },
    { id: 'active', label: 'Orders' },
    { id: 'history', label: 'History' },
    { id: 'profile', label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 z-50">
      <div className="max-w-md mx-auto bg-white border-t-[0.542px] border-[#E2E8F0] shadow-[0px_-4px_6px_-1px_rgba(0,0,0,0.05)] pt-[8.5px] pb-5">
        <div className="flex items-center justify-around px-2">
          {tabs.map((tab) => {
            const isActive = activeTab === tab.id;
            const color = isActive ? '#4F46E5' : '#94A3B8';
            
            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className="flex flex-col items-center gap-[6px] shrink-0 w-[64px]"
              >
                <div className="w-[24px] h-[24px] flex items-center justify-center relative">
                  {tab.id === 'home' && (
                    <svg viewBox="0 0 22 21" fill="none" className="w-[20px] h-[19px]">
                      <path d={svgPaths.p142b1b00} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      <path d={svgPaths.p2969bb80} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {tab.id === 'active' && (
                    <svg viewBox="0 0 22 23" fill="none" className="w-[19px] h-[20px]">
                      <path d={svgPaths.p22d3bd80} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      <path d={svgPaths.p152df280} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {tab.id === 'history' && (
                    <svg viewBox="0 0 24 24" fill="none" className="w-[20px] h-[20px]">
                      <path d={svgPaths.p316dba80} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      <path d="M3 3V8H8" stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      <path d={svgPaths.p39276200} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                  {tab.id === 'profile' && (
                    <svg viewBox="0 0 24 24" fill="none" className="w-[20px] h-[20px]">
                      <path d={svgPaths.p3659fa00} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                      <path d={svgPaths.pec29b0} stroke={color} strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  )}
                </div>
                <span className={`text-[10px] font-medium leading-[15px] ${isActive ? 'text-[#4F46E5]' : 'text-[#94A3B8]'}`}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
