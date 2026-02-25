const Dashboard = () => {
  return (
    <div>
      <h1 className="text-2xl font-serif font-bold mb-6">Admin Dashboard</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 shadow rounded-lg border-l-4 border-blue-500">
          <div className="text-gray-500 text-sm font-sans uppercase tracking-wider">
            Total Listings
          </div>
          <div className="text-3xl font-bold mt-1">24</div>
        </div>
        <div className="bg-white p-6 shadow rounded-lg border-l-4 border-green-500">
          <div className="text-gray-500 text-sm font-sans uppercase tracking-wider">
            Active Inquiries
          </div>
          <div className="text-3xl font-bold mt-1">12</div>
        </div>
        <div className="bg-white p-6 shadow rounded-lg border-l-4 border-purple-500">
          <div className="text-gray-500 text-sm font-sans uppercase tracking-wider">
            Total Users
          </div>
          <div className="text-3xl font-bold mt-1">8</div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
