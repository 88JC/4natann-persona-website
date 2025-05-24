"use client";

import IconLink, { 
  SpotifyIcon, 
  DiscordIcon, 
  XIcon, 
  InstagramIcon,
  MailIcon
} from "../components/IconLink";
import ProfileAvatar from "../components/ProfileAvatar";
import DiscordAvatar from "../components/DiscordAvatar";
import DiscordServer from "../components/DiscordServer";
import DiscordUser from "../components/DiscordUser";
import { useEffect, useState } from "react";

const CONFIG = {
  useDiscordAvatar: false,
  decorationInFront: true,
  showStatus: false,
  avatarSize: 190,
  mobileAvatarSize: 150,
  
};

const personInfo = {
  name: "Natan",
  username: "vampnms",
  discordId: "325277759855132682",
  socialLinks: {
    mail: "mailto:natannalfarizqi@gmail.com",
    spotify: "https://open.spotify.com/user/31tmsanmnz6epirtoadfgtjd7etm?si=_rjw-StqQ0evszjTfJDaPw&nd=1&dlsi=b966f2e9f36248d0",
    discord: "https://discord.com/users/325277759855132682",
    youtube: "https://youtube.com/@4natann",
    instagram: "https://www.instagram.com/vampnms"
  }
};

export default function Home() {
  const [avatarSize, setAvatarSize] = useState(CONFIG.avatarSize);
  const [clanTag, setClanTag] = useState<string | null>(null);

  useEffect(() => {
    const handleResize = () => {
      setAvatarSize(window.innerWidth < 640 ? CONFIG.mobileAvatarSize : CONFIG.avatarSize);
    };
    
    handleResize();
    window.addEventListener('resize', handleResize);
    
    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center px-4 sm:px-6 py-12 sm:py-20 bg-white dark:bg-black text-black dark:text-white">
      <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
        <div className="w-full flex flex-col items-center content-visibility-auto">
          <div 
            className="mb-4 sm:mb-8 relative flex items-center justify-center"
            style={{ 
              height: avatarSize,
              minHeight: avatarSize
            }}
          >
            {CONFIG.useDiscordAvatar ? (
              <DiscordAvatar 
                size={avatarSize}
                showStatus={CONFIG.showStatus}
                decorationInFront={CONFIG.decorationInFront}
                className="mx-auto"
              />
            ) : (
              <ProfileAvatar 
                imageUrl="/img/icon.gif"
                fallbackInitials={personInfo.name.split(' ').map(n => n[0]).join('')} 
                size={avatarSize}
              />
            )}
          </div>
          
          <h1 className="text-3xl sm:text-5xl text-white-500 font-bold mb-4 sm:mb-6 text-center">{personInfo.name}</h1>
          {clanTag && (
            <h2 className="text-xl sm:text-3xl text-white-500 font-bold mb-4 sm:mb-6 text-center">{clanTag}</h2>
          )}

          <div className="w-full mt-6 mb-8 grid grid-cols-1 lg:grid-cols-2 gap-4 px-2 sm:px-4">
            <DiscordUser onDataUpdate={(data) => setClanTag(data?.clan?.tag ?? null)} />
            <DiscordServer />
          </div>

          <div className="flex flex-wrap gap-6 sm:gap-12 justify-center mb-6">
            <IconLink href={personInfo.socialLinks.mail} icon={<MailIcon />} label="Email" />
            <IconLink href={personInfo.socialLinks.spotify} icon={<SpotifyIcon />} label="Spotify" />
            <IconLink href={personInfo.socialLinks.discord} icon={<DiscordIcon />} label="Discord" />
            <IconLink href={personInfo.socialLinks.youtube} icon={<XIcon />} label="Youtube" />
            <IconLink href={personInfo.socialLinks.instagram} icon={<InstagramIcon />} label="Instagram" />
          </div>
        </div>
      </div>
    </main>
  );
}
