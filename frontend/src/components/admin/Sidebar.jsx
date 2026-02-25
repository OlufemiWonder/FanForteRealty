import {Link, useLocation} from "react-router-dom";

const Sidebar = () => {
  const location = useLocation();

  const menuItems = [
    {name: "Dashboard", path: "/admin", icon: "📊"},
    {name: "Listings", path: "/admin/listings", icon: "🏠"},
    {name: "Users", path: "/admin/users", icon: "👥"},
    {name: "Inquiries", path: "/admin/inquiries", icon: "✉️"},
    {name: "Settings", path: "/admin/settings", icon: "⚙️"},
  ];

  return (
    <div className="w-64 bg-gray-900 h-screen text-white flex flex-col">
      <div className="p-6 text-2xl font-serif font-bold border-b border-gray-800">
        Admin Panel
      </div>
      <nav className="flex-1 p-4 space-y-2">
        {menuItems.map((item) => (
          <Link
            key={item.path}
            to={item.path}
            className={`flex items-center space-x-3 p-3 rounded transition ${
              location.pathname === item.path
                ? "bg-blue-600 text-white"
                : "text-gray-400 hover:bg-gray-800 hover:text-white"
            }`}
          >
            <span>{item.icon}</span>
            <span className="font-sans">{item.name}</span>
          </Link>
        ))}
      </nav>
      <div className="p-4 border-t border-gray-800">
        <Link to="/" className="text-gray-400 hover:text-white font-sans">
          ← Back to Site
        </Link>
      </div>
    </div>
  );
};

export default Sidebar;
