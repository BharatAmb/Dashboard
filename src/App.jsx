import { useState } from 'react';
import Header from './components/Header';
import MainContent from './components/MainContent';
import ProfileView from './components/ProfileView';
import RightStrip from './components/RightStrip';
import { Sidebar } from './components/sidebar';

function App() {
  // State to track which user is clicked (will pass down to components later)
  const [selectedUser, setSelectedUser] = useState(null);

  return (
    <div
    className="h-screen w-screen  flex items-center justify-center bg-[#eaf5f5]"
    style={{
      backgroundImage: `
        radial-gradient(circle at 15% 50%, rgba(162,224,224,0.4), transparent 40%),
        radial-gradient(circle at 85% 30%, rgba(255,204,188,0.4), transparent 40%),
        radial-gradient(circle at 50% 80%, rgba(200,220,255,0.4), transparent 50%)
      `,
    }}
  >
      <div className="flex h-full w-full max-w-350 rounded-3xl bg-white/45 backdrop-blur-xl border border-white/60 shadow-xl overflow-hidden relative text-[#2c4a52]">
        
        <Sidebar />

        <div className="flex flex-col flex-1 h-full overflow-hidden">
         <Header />
          
          <div className="flex flex-1 overflow-hidden">
            <MainContent />
            <ProfileView selectedUser={selectedUser} />
          </div>
        </div>

        {/* <RightStrip /> */}

      </div>
    </div>
  );
}

export default App;