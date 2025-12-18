import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Our Ecosystems', path: '/ecosystems' },
    { name: 'Powerveda Solar', path: '/powerveda-solar' },
    { name: 'Powerveda Software', path: '/powerveda-software' },
    { name: 'Contact Us', path: '/contact' },
  ];

  return (
    <footer className="bg-[#0F172A] text-white mt-20">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="text-xl font-bold mb-4">PranUrjaTek</h3>
            <p className="text-gray-400 text-sm">
              Empowering sustainability through innovative solar solutions and cutting-edge software.
            </p>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <ul className="space-y-2">
              {navLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-gray-400 hover:text-[#10B981] transition-colors text-sm"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-lg font-semibold mb-4">Contact Info</h4>
            <p className="text-gray-400 text-sm mb-2">Email: info@pranurjatek.com</p>
            <p className="text-gray-400 text-sm mb-2">Phone: +91 XXX XXX XXXX</p>
          </div>
        </div>

        <div className="border-t border-gray-700 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            &copy; {new Date().getFullYear()} PranUrjaTek. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;