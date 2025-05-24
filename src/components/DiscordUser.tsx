import { useEffect, useState } from 'react';

interface DiscordUserData {
  discord_status: string;
  status_color: string;
  status_text: string;
  active_on_discord_web: boolean;
  active_on_discord_desktop: boolean;
  active_on_discord_mobile: boolean;
  discord_avatar: string;
  avatar_decoration: string | null;
  discord_username: string;
  clan: {
    identity_guild_id: string;
    badge: string;
    tag: string;
  } | null;
  activities: Array<{
    type: number;
    name?: string;
    state?: string;
  }>;
  spotify: any;
  listening_to_spotify: boolean;
  custom_status: string | null;
  current_application: string | null;
}

interface DiscordUserProps {
  onDataUpdate?: (data: DiscordUserData | null) => void;
}

export default function DiscordUser({ onDataUpdate }: DiscordUserProps) {
  const [userData, setUserData] = useState<DiscordUserData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await fetch('/lanyard/discord');
        const data = await response.json();

        if (data.error) {
          throw new Error(data.error);
        }

        setUserData(data);
        onDataUpdate?.(data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Failed to fetch user data');
      } finally {
        setLoading(false);
      }
    };

    fetchUserData();
    // Refresh data every 30 seconds
    const interval = setInterval(fetchUserData, 30000);
    return () => clearInterval(interval);
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-2xl p-4 bg-transparent rounded-lg backdrop-blur-sm">
        <div className="animate-pulse flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700"></div>
          <div className="flex-1">
            <div className="h-5 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-2"></div>
            <div className="h-4 bg-gray-200 dark:bg-gray-700 rounded w-1/2"></div>
          </div>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="w-full max-w-2xl p-4 bg-red-50/10 dark:bg-red-900/10 rounded-lg">
        <p className="text-red-600 dark:text-red-400 text-center">{error}</p>
      </div>
    );
  }

  if (!userData) return null;

  return (
    <div className="w-full max-w-2xl bg-transparent rounded-lg backdrop-blur-sm border border-gray-200/20 dark:border-gray-800/20">
      <div className="p-4 sm:p-6">
        <div className="flex items-start gap-4 sm:gap-6">
          {/* User Avatar */}
          <div className="relative">
            <img
              src={userData.discord_avatar}
              alt={`${userData.discord_username}'s avatar`}
              className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white dark:border-gray-800 shadow-lg"
            />
            {userData.avatar_decoration && (
              <img
                src={userData.avatar_decoration}
                alt="Avatar decoration"
                className="absolute -top-2 -left-2 w-20 h-20 sm:w-24 sm:h-24"
              />
            )}
            <span className={`absolute bottom-0 right-0 w-4 h-4 rounded-full border-2 border-white dark:border-gray-800 ${userData.status_color}`} />
          </div>

          {/* User Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold mb-1 truncate">{userData.discord_username}</h2>
            <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
              <span className="capitalize">{userData.discord_status}</span>
              {userData.clan && (
                <>
                  <span className="text-gray-400">•</span>
                  <span>{userData.clan.tag}</span>
                </>
              )}
            </div>

            {/* Activities */}
            {userData.activities.length > 0 && (
              <div className="mt-3 space-y-2">
                {userData.listening_to_spotify && userData.spotify && (
                  <div className="flex items-center gap-2 text-sm text-green-500">
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="currentColor">
                      <path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/>
                    </svg>
                    <span>Listening to Spotify</span>
                  </div>
                )}
                {userData.custom_status && (
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    {userData.custom_status}
                  </div>
                )}
                {userData.current_application && (
                  <div className="text-sm text-gray-600 dark:text-gray-400">
                    Playing {userData.current_application}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Platform Indicators */}
          <div className="flex flex-col gap-1">
            {userData.active_on_discord_desktop && (
              <span className="text-green-500" title="Active on Desktop">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M13 7H7v6h6V7z" />
                  <path fillRule="evenodd" d="M2 5a2 2 0 012-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5zm2-2h12a2 2 0 012 2v10a2 2 0 01-2 2H4a2 2 0 01-2-2V5a2 2 0 012-2z" clipRule="evenodd" />
                </svg>
              </span>
            )}
            {userData.active_on_discord_mobile && (
              <span className="text-green-500" title="Active on Mobile">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M7 2a2 2 0 00-2 2v12a2 2 0 002 2h6a2 2 0 002-2V4a2 2 0 00-2-2H7zm3 14a1 1 0 100-2 1 1 0 000 2z" />
                </svg>
              </span>
            )}
            {userData.active_on_discord_web && (
              <span className="text-green-500" title="Active on Web">
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M4.083 9h1.946c.089-1.546.383-2.97.837-4.118A6.004 6.004 0 004.083 9zM10 2a8 8 0 100 16 8 8 0 000-16zm0 2c-.076 0-.232.032-.465.262-.238.234-.497.623-.737 1.182-.389.907-.673 2.142-.766 3.556h3.936c-.093-1.414-.377-2.649-.766-3.556-.24-.56-.5-.948-.737-1.182C10.232 4.032 10.076 4 10 4zm3.971 5c-.089-1.546-.383-2.97-.837-4.118A6.004 6.004 0 0115.917 9h-1.946zm-2.003 2H8.032c.093 1.414.377 2.649.766 3.556.24.56.5.948.737 1.182.233.23.389.262.465.262.076 0 .232-.032.465-.262.238-.234.498-.623.737-1.182.389-.907.673-2.142.766-3.556zm1.166 4.118c.454-1.147.748-2.572.837-4.118h1.946a6.004 6.004 0 01-2.783 4.118zm-6.268 0C6.412 13.97 6.118 12.546 6.03 11H4.083a6.004 6.004 0 002.783 4.118z" clipRule="evenodd" />
                </svg>
              </span>
            )}
          </div>
        </div>
      </div>
    </div>
  );
} 