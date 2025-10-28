
import React from 'react';
import { TwitterIcon } from './icons/TwitterIcon';
import { DiscordIcon } from './icons/DiscordIcon';

const Footer: React.FC = () => {
  return (
    <footer className="fixed bottom-0 left-0 right-0 w-full text-center p-4 z-10">
      <div className="flex justify-center space-x-6">
        <a href="https://twitter.com" target="_blank" rel="noopener noreferrer" aria-label="Follow us on Twitter" className="text-cyber-cyan/70 hover:text-cyber-cyan transition-colors duration-200">
          <TwitterIcon />
        </a>
        <a href="https://discord.com" target="_blank" rel="noopener noreferrer" aria-label="Join our Discord" className="text-cyber-cyan/70 hover:text-cyber-cyan transition-colors duration-200">
          <DiscordIcon />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
