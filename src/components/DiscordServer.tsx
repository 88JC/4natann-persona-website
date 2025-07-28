import { useEffect, useState } from 'react';

interface DiscordServerData {
  name: string;
  memberCount: number;
  totalMembers: number;
  iconUrl: string | null;
  description: string | null;
  banner: string | null;
  features: string[];
  inviteCode: string;
  members: {
    username: string;
    status: string;
    avatarUrl: string;
  }[];
}

export default function DiscordServer() {
  const [serverData, setServerData] = useState<DiscordServerData | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchServerData = async () => {
      try {
        const response = await fetch('/api/discord');
        const result = await response.json();

        if (!result.success) {
          throw new Error(result.error || 'Failed to fetch server data');
        }

        setServerData(result.data);
      } catch (err) {
        setError(err instanceof Error ? err.message : 'Something went wrong');
      } finally {
        setLoading(false);
      }
    };

    fetchServerData();
  }, []);

  if (loading) {
    return (
      <div className="w-full max-w-2xl p-4 bg-transparent rounded-lg backdrop-blur-sm">
        <div className="animate-pulse flex items-center gap-4">
          <div className="w-16 h-16 rounded-full bg-gray-200 dark:bg-gray-700 shrink-0"></div>
          <div className="flex-1">
            <div className="h-6 bg-gray-200 dark:bg-gray-700 rounded w-3/4 mb-3"></div>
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

  if (!serverData) return null;

  return (
    <div className="w-full max-w-2xl bg-transparent rounded-lg backdrop-blur-sm border border-gray-200/20 dark:border-gray-800/20 overflow-hidden">
      <div className="p-4 sm:p-6">
        <div className="flex items-start gap-4 sm:gap-6">
          {/* Server Icon */}
          <div className="relative shrink-0">
            {serverData.iconUrl && (
              <img 
                src={serverData.iconUrl}
                alt={`${serverData.name} server icon`}
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-white dark:border-gray-800 shadow-lg"
              />
            )}
            {serverData.features.includes('VERIFIED') && (
              <span className="absolute -bottom-1 -right-1 bg-blue-500 p-1 rounded-full">
                <svg className="w-3 h-3 text-white" fill="currentColor" viewBox="0 0 20 20">
                  <path d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" />
                </svg>
              </span>
            )}
          </div>

          {/* Server Info */}
          <div className="flex-1 min-w-0">
            <h2 className="text-xl sm:text-2xl font-bold mb-1 truncate">{serverData.name}</h2>
            
            {serverData.description && (
              <p className="text-gray-600 dark:text-gray-400 text-sm mb-2 line-clamp-2">
                {serverData.description}
              </p>
            )}

            <div className="flex items-center gap-3 text-sm">
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-semibold text-green-500">{serverData.memberCount}</span> online
              </p>
              <span className="text-gray-400 dark:text-gray-600">•</span>
              <p className="text-gray-600 dark:text-gray-400">
                <span className="font-semibold">{serverData.totalMembers}</span> members
              </p>
            </div>
          </div>

          {/* Join Button */}
          <div className="shrink-0">
            <a 
              href={`https://discord.gg/${serverData.inviteCode}`}
              target="_blank" 
              rel="noopener noreferrer"
              className="px-4 py-2 bg-[#5865F2] hover:bg-[#4752C4] text-white text-sm rounded-md transition-colors whitespace-nowrap"
            >
              Join Server
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}