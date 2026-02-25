import {Link} from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-white py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-4 gap-8">
        <div className="col-span-1 md:col-span-2">
          <div className="text-2xl font-serif font-bold mb-4">FANFORTE</div>
          <p className="text-gray-400 font-sans max-w-sm">
            Curating the most prestigious properties for a lifestyle of elegance
            and comfort.
          </p>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Quick Links</h4>
          <ul className="space-y-2 text-gray-400 font-sans">
            <li>
              <Link to="/" className="hover:text-white">
                Home
              </Link>
            </li>
            <li>
              <Link to="/properties" className="hover:text-white">
                Properties
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                About
              </Link>
            </li>
          </ul>
        </div>
        <div>
          <h4 className="font-serif font-bold mb-4">Contact</h4>
          <ul className="space-y-2 text-gray-400 font-sans">
            <li>Lagos, Nigeria</li>
            <li>contact@fanforterealty.com</li>
            <li>+234 123 4567</li>
          </ul>
        </div>
      </div>
      <div className="mt-12 pt-8 border-t border-gray-800 text-center text-gray-400 font-sans">
        &copy; {new Date().getFullYear()} FanForte Realty. All rights reserved.
      </div>
    </footer>
  );
};

export default Footer;
