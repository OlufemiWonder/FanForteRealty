import {Link} from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-white shadow-md py-4 px-6 flex justify-between items-center">
      <div className="text-2xl font-serif font-bold text-gray-800">
        <Link to="/">FANFORTE</Link>
      </div>
      <div className="space-x-6 font-sans">
        <Link to="/" className="hover:text-blue-600">
          Home
        </Link>
        <Link to="/properties" className="hover:text-blue-600">
          Properties
        </Link>
        <Link to="/about" className="hover:text-blue-600">
          About
        </Link>
        <Link to="/contact" className="hover:text-blue-600">
          Contact
        </Link>
      </div>
      <div className="font-sans">
        <button className="bg-gray-800 text-white px-4 py-2 rounded">
          Contact Us
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
