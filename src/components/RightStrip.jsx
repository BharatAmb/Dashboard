export default function RightStrip() {
    return (
      <aside className="w-[60px] h-full border-l border-white/40 bg-white/20 flex flex-col items-center py-6 gap-6">
        {/* Search, notifications, dark mode toggle */}
        <div className="w-8 h-8 bg-gray-200 rounded-full"></div> {/* Placeholder for flag */}
        <div className="w-6 h-6 bg-gray-300 rounded-full"></div> {/* Placeholder for icon */}
        <div className="w-6 h-6 bg-gray-300 rounded-full"></div> {/* Placeholder for icon */}
      </aside>
    );
  }