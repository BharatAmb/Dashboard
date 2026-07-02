import { useState } from 'react';
import Sidebar from './components/sidebar';
import { contactsData } from "./components/MainContent";
import Header from "./components/Header";
import MainContent from "./components/MainContent";
import ProfileView from "./components/ProfileView";
import RightStrip from "./components/RightStrip";
import { useTheme } from './components/Theme';


function App() {
  // State to track which user is clicked (will pass down to components later)
  const [selectedId, setSelectedId] = useState(1);
  const selected = contactsData.find((c) => c.id === selectedId) ?? contactsData[0];
  const { theme } = useTheme();

  return (
    <div
      className={`h-screen w-screen flex items-center justify-center transition-all duration-500 ${
        theme === "dark"
          ? "bg-[#011D3B] bg-[radial-gradient(circle_at_15%_50%,rgba(0,49,99,0.6),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(0,49,99,0.5),transparent_45%),radial-gradient(circle_at_50%_85%,rgba(0,49,99,0.7),transparent_50%)]"
          : "bg-[#eaf5f5] bg-[radial-gradient(circle_at_15%_50%,rgba(162,224,224,0.5),transparent_45%),radial-gradient(circle_at_85%_30%,rgba(255,204,188,0.5),transparent_45%),radial-gradient(circle_at_50%_85%,rgba(200,220,255,0.5),transparent_50%)]"
      }`}
    >
      <div
        className={`flex h-full w-full backdrop-blur-xl border shadow-2xl overflow-hidden relative transition-all duration-500 ${
          theme === "dark"
            ? "bg-[#003163]/30 border-white/10"
            : "bg-white/45 border-white/60"
        }`}
      >
        <Sidebar />
  
        <div className="flex flex-col flex-1 h-full overflow-hidden">
          <Header />
          <div className="flex overflow-hidden pr-5 border border-white/60 rounded-md mx-3">
            <MainContent
              selectedId={selectedId}
              onSelect={setSelectedId}
            />
            <ProfileView contact={selected} />
          </div>
        </div>
  
        <RightStrip />
      </div>
    </div>
  );
}

export default App;