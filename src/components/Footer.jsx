import { FaFacebookF, FaInstagram, FaXTwitter } from "react-icons/fa6";

const Footer = () => {
  return (
    <footer className="bg-[#061226] text-white px-8 md:px-30 py-16">
      
      {/* Top Footer */}
      <div className="grid grid-cols-1 md:grid-cols-6 gap-10">

        {/* Logo & Description */}
        <div className="md:col-span-2">
          <h1 className="text-4xl font-bold">DigiTools</h1>

          <p className="text-gray-400 mt-5 leading-7 max-w-sm">
            Premium digital tools for creators, professionals,
            and businesses. Work smarter with our suite of
            powerful tools.
          </p>
        </div>

        {/* Product */}
        <div>
          <h2 className="font-semibold text-lg mb-5">Product</h2>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white duration-300 cursor-pointer">
              Features
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Pricing
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Templates
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Integrations
            </li>
          </ul>
        </div>

        {/* Company */}
        <div>
          <h2 className="font-semibold text-lg mb-5">Company</h2>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white duration-300 cursor-pointer">
              About
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Blog
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Careers
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Press
            </li>
          </ul>
        </div>

        {/* Resources */}
        <div>
          <h2 className="font-semibold text-lg mb-5">Resources</h2>

          <ul className="space-y-3 text-gray-400">
            <li className="hover:text-white duration-300 cursor-pointer">
              Documentation
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Help Center
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Community
            </li>

            <li className="hover:text-white duration-300 cursor-pointer">
              Contact
            </li>
          </ul>
        </div>

        {/* Social */}
        <div>
          <h2 className="font-semibold text-lg mb-5">Social Links</h2>

          <div className="flex items-center gap-4">

            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-110 duration-300">
              <FaInstagram />
            </div>

            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-110 duration-300">
              <FaFacebookF />
            </div>

            <div className="w-10 h-10 rounded-full bg-white text-black flex items-center justify-center cursor-pointer hover:scale-110 duration-300">
              <FaXTwitter />
            </div>
          </div>
        </div>
      </div>

      {/* Divider */}
      <div className="border-t border-gray-700 mt-14 pt-6 flex flex-col md:flex-row justify-between items-center text-gray-500 text-sm">
        
        <p>© 2026 DigiTools. All rights reserved.</p>

        <div className="flex gap-6 mt-4 md:mt-0">
          <p className="hover:text-white cursor-pointer">
            Privacy Policy
          </p>

          <p className="hover:text-white cursor-pointer">
            Terms of Service
          </p>

          <p className="hover:text-white cursor-pointer">
            Cookies
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;