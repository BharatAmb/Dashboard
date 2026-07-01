export default function Header() {
    return (
      <header className="h-[70px] w-full flex items-center justify-between px-6 bg-transparent border-b border-white/40">
        <div className="font-semibold text-gray-700">Contacts</div>
        <div className="flex-1 max-w-md mx-4">
          {/* Search bar will go here */}
          <input 
            type="text" 
            placeholder="Search Contacts..." 
            className="w-full bg-white/50 rounded-full px-4 py-1 outline-none text-sm"
          />
        </div>
        <div>
          {/* Create Contact Button */}
          <button className="px-4 py-1 bg-blue-100 text-blue-600 rounded-full text-sm font-medium border border-blue-200">
            + Create Contact
          </button>
        </div>
      </header>
    );
  }