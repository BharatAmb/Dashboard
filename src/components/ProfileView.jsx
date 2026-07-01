export default function ProfileView({ selectedUser }) {
    return (
      <main className="flex-1 h-full p-8 bg-transparent flex flex-col items-center justify-center">
        {/* Show selectedUser details here */}
        <div className="w-full max-w-lg bg-white/50 rounded-2xl p-8 text-center border border-white/60 shadow-sm">
          <h2 className="text-xl font-bold text-gray-700">Profile Details</h2>
          <p className="text-gray-500 text-sm mt-2">Select a user to view</p>
        </div>
      </main>
    );
  }