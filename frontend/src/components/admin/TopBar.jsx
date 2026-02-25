const TopBar = () => {
  return (
    <header className="bg-white shadow-sm border-b h-16 flex items-center justify-between px-6">
      <div className="text-gray-600 font-sans text-sm">
        Welcome back, Administrator
      </div>
      <div className="flex items-center space-x-4">
        <button className="p-2 text-gray-500 hover:bg-gray-100 rounded-full relative">
          <span>🔔</span>
          <span className="absolute top-1 right-1 bg-red-500 w-2 h-2 rounded-full border border-white"></span>
        </button>
        <div className="flex items-center space-x-3 pl-4 border-l">
          <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-white font-bold">
            A
          </div>
          <span className="text-gray-700 font-medium font-sans">Admin</span>
        </div>
      </div>
    </header>
  );
};

export default TopBar;
