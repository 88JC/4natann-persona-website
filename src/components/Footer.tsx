import React from 'react';

const Footer: React.FC = () => {
  return (
    <footer className="mt-auto py-4">
      <div className="container mx-auto px-4">
        <div className="text-center">
          <p className="hidden md:block text-sm text-gray-600 dark:text-gray-400">
            Powered by{' '}
            <a 
              href="https://jecky.id" 
              target="_blank" 
              rel="noopener noreferrer"
              className="text-blue-600 dark:text-blue-400 hover:text-blue-800 dark:hover:text-blue-300 transition-colors duration-200"
            >
              88JC
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;