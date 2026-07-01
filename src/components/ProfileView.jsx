import React from 'react';
import { 
  Smartphone, 
  Phone, 
  Mail, 
  MessageSquare, 
  MapPin, 
  FileText, 
  Clipboard 
} from 'lucide-react';

const ProfileView = () => {
  // Data array mirroring the contact information in the screenshot
  const contactInfo = [
    { id: 1, icon: Smartphone, label: 'Mobile Phone', value: '303-570-0941' },
    { id: 2, icon: Phone, label: 'Home Phone', value: '543-769-0002' },
    { id: 3, icon: Mail, label: 'Email Address', value: 'andre-allison@allison.hn' },
    { id: 4, icon: MessageSquare, label: 'Message', value: '@andreallison' },
    { id: 5, icon: MapPin, label: 'Address', value: '866 Romrog Way, Curtis, 69025, Nebraska' },
    { id: 6, icon: FileText, label: 'Notes', value: 'Nulla vitae elit libero, a pharetra augue. Duis mollis, est non' },
  ];

  return (
    <div className="max-w-[440px] mx-auto bg-[#fcfdfd] rounded-xl shadow-[0_8px_30px_rgb(0,0,0,0.04)] overflow-hidden font-sans border border-[#eef2f5]">
      
      {/* Top Profile Section */}
      <div className="bg-gradient-to-b from-[#eaf3f5] to-[#f4f8f9] pt-10 pb-8 px-6 text-center">
        <div className="inline-block relative">
          <img
            className="w-[110px] h-[110px] rounded-full object-cover shadow-sm ring-4 ring-white/50"
            src="https://randomuser.me/api/portraits/women/44.jpg" 
            alt="Andre Allison"
          />
        </div>
        <h2 className="mt-4 text-[22px] font-bold text-[#1f405c] tracking-tight">
          Andre Allison
        </h2>
        <p className="text-[#2b587a] mt-1 text-[15px] font-medium">
          Investor Implementation Analyst, Harvey Inc
        </p>
      </div>

      {/* Contact Details List Section */}
      <div className="px-8 py-2">
        {contactInfo.map((item, index) => (
          <div 
            key={item.id} 
            className={`flex items-center justify-between py-[18px] ${
              index !== contactInfo.length - 1 ? 'border-b border-[#edf2f5]' : ''
            }`}
          >
            <div className="flex items-center space-x-4 flex-1 pr-4">
              
              {/* Left Icon Container */}
              <div className="bg-[#eef4f6] w-[42px] h-[42px] rounded-full flex items-center justify-center flex-shrink-0">
                <item.icon className="w-5 h-5 text-[#5e8299]" strokeWidth={1.5} />
              </div>
              
              {/* Text Information */}
              <div className="flex flex-col justify-center">
                <span className="text-[13px] font-medium text-[#7a9ab1]">
                  {item.label}
                </span>
                <span className="text-[#1f405c] font-semibold text-[15px] mt-0.5 leading-snug">
                  {item.value}
                </span>
              </div>
            </div>

            {/* Right Copy Action Icon */}
            <button 
              className="text-[#5e8299] hover:text-[#1f405c] hover:bg-[#eef4f6] p-2 rounded-md transition-all flex-shrink-0"
              aria-label={`Copy ${item.label}`}
            >
              <Clipboard className="w-[18px] h-[18px]" strokeWidth={2} />
            </button>
          </div>
        ))}
      </div>
      
    </div>
  );
};

export default ProfileView;