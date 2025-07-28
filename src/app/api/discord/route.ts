import { NextResponse } from 'next/server';

const DISCORD_GUILD_ID = '1395297958567874641';
const DISCORD_INVITE_CODE = 'uuMTfZChp4';
const DISCORD_WIDGET_URL = `https://discord.com/api/guilds/${DISCORD_GUILD_ID}/widget.json`;
const DISCORD_INVITE_API = `https://discord.com/api/v10/invites/${DISCORD_INVITE_CODE}?with_counts=true`;
const DISCORD_CDN = 'https://cdn.discordapp.com';

export async function GET() {
  try {
    const [widgetResponse, inviteResponse] = await Promise.all([
      fetch(DISCORD_WIDGET_URL),
      fetch(DISCORD_INVITE_API)
    ]);
    
    if (!widgetResponse.ok) {
      throw new Error('Failed to fetch Discord widget data');
    }

    if (!inviteResponse.ok) {
      throw new Error('Failed to fetch invite data');
    }

    const widgetData = await widgetResponse.json();
    const inviteData = await inviteResponse.json();
    
    const iconHash = inviteData.guild?.icon || widgetData.icon;
    const iconUrl = iconHash 
      ? `${DISCORD_CDN}/icons/${inviteData.guild?.id || DISCORD_GUILD_ID}/${iconHash}.${iconHash.startsWith('a_') ? 'gif' : 'png'}?size=512`
      : null;

    return NextResponse.json({
      success: true,
      data: {
        inviteCode: DISCORD_INVITE_CODE,
        memberCount: widgetData.presence_count,
        totalMembers: inviteData.approximate_member_count || 0,
        members: widgetData.members.map((member: any) => ({
          username: member.username,
          status: member.status,
          avatarUrl: member.avatar_url,
        })),
        name: inviteData.guild?.name || widgetData.name,
        id: inviteData.guild?.id || widgetData.id,
        iconUrl: iconUrl,
        description: inviteData.guild?.description || null,
        verificationLevel: inviteData.guild?.verification_level || null,
        features: inviteData.guild?.features || [],
        banner: inviteData.guild?.banner 
          ? `${DISCORD_CDN}/banners/${inviteData.guild.id}/${inviteData.guild.banner}.${inviteData.guild.banner.startsWith('a_') ? 'gif' : 'png'}?size=1024`
          : null
      }
    });

  } catch (error) {
    console.error('Error fetching Discord data:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Failed to fetch Discord data',
      },
      { status: 500 }
    );
  }
} 