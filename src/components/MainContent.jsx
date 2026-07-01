import React from 'react';
import { 
  Contact, Heart, Clock, Copy, Trash2, 
  Folder, Download, Upload, Printer, ArrowDownUp
} from 'lucide-react';

const contactsData = [
  { id: 1, name: 'Andre Allison', email: 'andre-allison@allison.hn', avatar: 'https://i.pravatar.cc/150?u=andre', selected: true },
  { id: 2, name: 'Allion Murphy', email: 'allion-murphy@aool.com', avatar: 'https://i.pravatar.cc/150?u=allion' },
  { id: 3, name: 'Ann Skinner', email: 'ann-skinner@shotmail.com', color: 'bg-[#f08b33]' },
  { id: 4, name: 'Brandon Leonard', email: 'brandon-leonard@aahoo.com', color: 'bg-[#2cbca3]', selected: true },
  { id: 5, name: 'Boris Ramirez', email: 'boris-ramiraz@aahoo.com', avatar: 'https://i.pravatar.cc/150?u=boris' },
  { id: 6, name: 'Carmen Erickson', email: 'carmen-erickson@aool.com', avatar: 'https://i.pravatar.cc/150?u=carmen' },
  { id: 7, name: 'Carroll Hunt', email: 'carroll-hunt@hunt.hn', avatar: 'https://i.pravatar.cc/150?u=carroll' },
  { id: 8, name: 'Ellen Boone', email: 'ellen-boone@amail.com', color: 'bg-[#4585f4]' },
  { id: 9, name: 'Elbert Elliott', email: 'elbert-elliott@liive.com', avatar: 'https://i.pravatar.cc/150?u=elbert' },
  { id: 10, name: 'Emanuel Owens', email: 'emanuel-owens@hiive.com', color: 'bg-[#08c0c9]' },
  { id: 11, name: 'Ann Skinner', email: 'ann-skinner@shotmail.com', color: 'bg-[#f08b33]' },
  { id: 12, name: 'Brandon Leonard', email: 'brandon-leonard@aahoo.com', color: 'bg-[#2cbca3]', selected: true },
  { id: 13, name: 'Boris Ramirez', email: 'boris-ramiraz@aahoo.com', avatar: 'https://i.pravatar.cc/150?u=boris' },
  { id: 14, name: 'Carmen Erickson', email: 'carmen-erickson@aool.com', avatar: 'https://i.pravatar.cc/150?u=carmen' },
  { id: 15, name: 'Carroll Hunt', email: 'carroll-hunt@hunt.hn', avatar: 'https://i.pravatar.cc/150?u=carroll' },
  { id: 16, name: 'Ellen Boone', email: 'ellen-boone@amail.com', color: 'bg-[#4585f4]' },
  { id: 17, name: 'Elbert Elliott', email: 'elbert-elliott@liive.com', avatar: 'https://i.pravatar.cc/150?u=elbert' },
  { id: 18, name: 'Emanuel Owens', email: 'emanuel-owens@hiive.com', color: 'bg-[#08c0c9]' },
];

export default function MainContent() {
  return (
    /* Outer container simulating the desktop wallpaper behind the app */
    <div className="relative flex h-screen w-full bg-[#f4f2ec] overflow-hidden font-sans">
      
      {/* Decorative background blobs to simulate the colorful blur in the screenshot */}
      <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-br from-blue-100/40 via-transparent to-orange-100/40" />
      <div className="absolute -top-[10%] -left-[10%] w-[40%] h-[40%] bg-blue-200/50 rounded-full blur-[100px]" />
      <div className="absolute bottom-[-10%] left-[10%] w-[30%] h-[30%] bg-orange-200/50 rounded-full blur-[100px]" />

      {/* Main App Window with Glassmorphism */}
      <div className="relative z-10 flex h-full w-full bg-white/30 backdrop-blur-2xl border-white/40 text-slate-800">
        
        {/* My Contacts Sidebar */}
        <nav className="w-[230px] h-full overflow-y-auto border-r border-white/30 py-5">
          
          {/* Main Links */}
          <div className="mb-7">
            <h3 className="text-[12px] font-medium text-[#829dab] mb-2 px-4">My Contacts</h3>
            <ul className="space-y-0.5 px-2">
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg bg-[#d0e6e6]/60 text-[#1e3a4b] font-medium text-[13.5px] transition-colors">
                  <Contact size={16} strokeWidth={1.5} />
                  All Contacts
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Heart size={16} strokeWidth={1.5} />
                  Favorites
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Clock size={16} strokeWidth={1.5} />
                  Frequently Contacted
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Copy size={16} strokeWidth={1.5} />
                  Duplicates
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Trash2 size={16} strokeWidth={1.5} />
                  Deleted Contacts
                </button>
              </li>
            </ul>
          </div>

          {/* Groups */}
          <div className="mb-7">
            <h3 className="text-[12px] font-medium text-[#829dab] mb-2 px-4">Groups</h3>
            <ul className="space-y-0.5 px-2">
              {[
                { name: 'Most Important', color: 'text-emerald-500' },
                { name: 'Work', color: 'text-amber-500' },
                { name: 'Family', color: 'text-blue-500' },
                { name: 'Projects', color: 'text-red-400' },
                { name: 'Recent Leads', color: 'text-fuchsia-500' },
              ].map((group) => (
                <li key={group.name}>
                  <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                    <Folder size={16} strokeWidth={1.5} className={group.color} />
                    {group.name}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div>
            <h3 className="text-[12px] font-medium text-[#829dab] mb-2 px-4">Actions</h3>
            <ul className="space-y-0.5 px-2">
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Download size={16} strokeWidth={1.5} />
                  Import
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Upload size={16} strokeWidth={1.5} />
                  Export
                </button>
              </li>
              <li>
                <button className="w-full flex items-center gap-3 px-3 py-1.5 rounded-lg hover:bg-white/20 text-[#4c6778] font-medium text-[13.5px] transition-colors">
                  <Printer size={16} strokeWidth={1.5} />
                  Print
                </button>
              </li>
            </ul>
          </div>
        </nav>

        {/* All Contacts List */}
        <section className="w-85  h-screen overflow-y-scroll flex flex-col border-r border-white/30 bg-white/10">
          <div className="flex justify-between items-center px-6 py-5">
            <h3 className="font-semibold text-[#1e3a4b] text-[15px]">All Contacts</h3>
            <button className="text-[#4c6778] hover:text-[#1e3a4b] transition-colors">
              <ArrowDownUp size={16} strokeWidth={2} />
            </button>
          </div>
          
          <div className="flex-1 overflow-y-auto pb-4 custom-scrollbar">
            {contactsData.map((contact) => (
              <div 
                key={contact.id}
                className={`flex items-center gap-4 py-3 pl-5 pr-4 cursor-pointer transition-colors border-l-4 ${
                  contact.selected 
                    ? 'bg-[#dceced]/80 border-transparent' 
                    : 'hover:bg-white/30 border-transparent'
                }`}
              >
                {contact.avatar ? (
                  <img 
                    src={contact.avatar} 
                    alt={contact.name} 
                    className="w-[38px] h-[38px] rounded-full object-cover shadow-sm"
                  />
                ) : (
                  <div className={`w-[38px] h-[38px] rounded-full flex items-center justify-center text-white text-[15px] font-medium shadow-sm ${contact.color}`}>
                    {contact.name.charAt(0)}
                  </div>
                )}
                
                <div className="flex flex-col truncate leading-tight">
                  <span className={`text-[14.5px] truncate ${contact.selected ? 'font-semibold text-[#1e3a4b]' : 'font-medium text-[#2a4556]'}`}>
                    {contact.name}
                  </span>
                  <span className="text-[13px] text-[#748f9e] mt-0.5 truncate">
                    {contact.email}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </section>
        
      </div>
    </div>
  );
}