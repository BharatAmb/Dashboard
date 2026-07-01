export default function MainContent() {
    return (
      <div className="flex h-full flex-1">
        {/* My Contacts (Static, scrollable) */}
        <nav className="w-[220px] h-full overflow-y-auto border-r border-white/40 p-4 bg-white/10">
          <h3 className="text-xs font-bold text-gray-500 mb-4 uppercase">My Contacts</h3>
          {/* Group links go here */}
        </nav>
  
        {/* All Contacts (Clickable users) */}
        <section className="w-[300px] h-full overflow-y-auto border-r border-white/40 p-4 bg-white/10">
          <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-700">All Contacts</h3>
          </div>
          {/* User list will map here */}
        </section>
      </div>
    );
  }