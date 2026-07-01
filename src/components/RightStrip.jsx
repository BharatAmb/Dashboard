import React from 'react';
import { Search, Bell, CheckCircle, Moon, User } from 'lucide-react';
import profileImg from "../assets/react.svg"
export default function RightStrip() {
  const iconSize = 24;
  
  return (
    <aside className="fixed right-0 top-0 h-screen w-16 bg-gray-50 flex flex-col items-center py-6 gap-8 border-l border-gray-200">
      {/* Profile Image */}
      <div className="mb-4">
        <img 
          src={profileImg} 
          alt="User Profile" 
          className="w-9 h-9 rounded-full object-cover border border-gray-300"
        />
      </div>

      {/* Language Selector */}
      <button className="w-7 h-7 rounded-full overflow-hidden border border-gray-200">
        <img 
          src={profileImg} 
          alt="English" 
          className="w-full h-full object-cover"
        />
      </button>

      {/* Action Icons */}
      <nav className="flex flex-col gap-8 text-gray-600">
        <button aria-label="Search" className="hover:text-blue-600 transition-colors">
          <Search size={iconSize} />
        </button>
        
        <button aria-label="Notifications" className="relative hover:text-blue-600 transition-colors">
          <Bell size={iconSize} />
          {/* Notification Indicator Dot */}
          <span className="absolute -top-1 -right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-white"></span>
        </button>
        
        <button aria-label="Tasks" className="hover:text-blue-600 transition-colors">
          <CheckCircle size={iconSize} />
        </button>
        
        <button aria-label="Toggle Dark Mode" className="hover:text-blue-600 transition-colors">
          <Moon size={iconSize} />
        </button>
      </nav>
    </aside>
  );
}