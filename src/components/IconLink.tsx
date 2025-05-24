'use client';

import Link from 'next/link';
import { 
  SiDiscord, 
  SiX, 
  SiInstagram,
  SiGmail,
  SiSpotify,
  SiYoutube
} from '@icons-pack/react-simple-icons';

interface IconLinkProps {
  href: string;
  icon: React.ReactNode;
  label: string;
  className?: string;
}

export default function IconLink({ href, icon, label, className = '' }: IconLinkProps) {
  return (
    <Link
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={label}
      className={`text-black dark:text-white hover:opacity-70 transition-opacity duration-300 hover:scale-110 ${className}`}
    >
      {icon}
      <span className="sr-only">{label}</span>
    </Link>
  );
}

export function SpotifyIcon(props: React.SVGProps<SVGSVGElement>) {
  return <SiSpotify size={25} title="Spotify" className="hover:text-[#1DB954]" {...props} />;
}

export function DiscordIcon(props: React.SVGProps<SVGSVGElement>) {
  return <SiDiscord size={25} title="Discord" className="hover:text-[#5865F2]" {...props} />;
}

export function XIcon(props: React.SVGProps<SVGSVGElement>) {
  return <SiYoutube size={25} title="Youtube" className="hover:text-[#FF0000]" {...props} />;
}

export function InstagramIcon(props: React.SVGProps<SVGSVGElement>) {
  return <SiInstagram size={25} title="Instagram" className="hover:text-[#E4405F]" {...props} />;
}

export function MailIcon(props: React.SVGProps<SVGSVGElement>) {
  return <SiGmail size={25} title="Email" className="hover:text-[#EA4335]" {...props} />;
} 