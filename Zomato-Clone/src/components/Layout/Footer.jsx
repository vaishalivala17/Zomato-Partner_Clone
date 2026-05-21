import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-white border-t border-gray-200 mt-auto">
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <div className="md:flex md:items-center md:justify-between">
          <div className="flex justify-center md:justify-start mb-4 md:mb-0">
            <span className="text-gray-500 text-sm">
              &copy; {new Date().getFullYear()} Zomato Partner Dashboard created by <a href="https://vaishalivala-portfolio.netlify.app" target="_blank" className="text-[var(--primary)]">
                 Vaishali Vala
              </a>.
            </span>
          </div>
          <div className="flex justify-center space-x-6 md:order-2">
            <a href="#" className="text-gray-400 hover:text-[var(--primary)] text-sm">
              Terms of Service
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--primary)] text-sm">
              Privacy Policy
            </a>
            <a href="#" className="text-gray-400 hover:text-[var(--primary)] text-sm">
              Help Center
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
