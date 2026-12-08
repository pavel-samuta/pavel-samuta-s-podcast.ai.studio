import React, {useState} from 'react';
import {
  ArrowUpRight,
  AudioLines,
  AudioWaveform,
  Bookmark,
  BookMarked,
  BookOpen,
  Box,
  Check,
  Copy,
  Disc3,
  Globe,
  Headphones,
  Heart,
  LucideIcon,
  Mic,
  Music,
  Play,
  Podcast,
  Radio,
  Rss,
  ShoppingBag,
  Smartphone,
  Speaker,
  Waves,
} from 'lucide-react';
import {PodcastPlatform} from '../data/platforms';

interface PlatformVisual {
  icon: LucideIcon;
  bgColor: string;
}

const PLATFORM_VISUAL_MAP: Record<string, PlatformVisual> = {
  spotify: {icon: AudioLines, bgColor: '#15803D'},
  'apple-podcasts': {icon: Podcast, bgColor: '#7C3AED'},
  'amazon-music': {icon: Headphones, bgColor: '#0369A1'},
  'amazon-com': {icon: ShoppingBag, bgColor: '#B45309'},
  'youtube-music': {icon: Play, bgColor: '#DC2626'},
  'player-fm': {icon: Radio, bgColor: '#B91C1C'},
  iheartradio: {icon: Heart, bgColor: '#BE123C'},
  audacy: {icon: Waves, bgColor: '#1D4ED8'},
  deezer: {icon: Disc3, bgColor: '#6D28D9'},
  gaana: {icon: Music, bgColor: '#C2410C'},
  boomplay: {icon: Speaker, bgColor: '#047857'},
  'yandex-music': {icon: Disc3, bgColor: '#B45309'},
  litres: {icon: BookOpen, bgColor: '#C2410C'},
  zvuk: {icon: AudioWaveform, bgColor: '#0F766E'},
  mybook: {icon: BookMarked, bgColor: '#1D4ED8'},
  mave: {icon: Mic, bgColor: '#0F141B'},
  'podcast-addict': {icon: Smartphone, bgColor: '#B45309'},
  castbox: {icon: Box, bgColor: '#C2410C'},
  fyyd: {icon: Rss, bgColor: '#334155'},
  themelo: {icon: Globe, bgColor: '#1E40AF'},
};

interface PlatformCardProps {
  platform: PodcastPlatform;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpenPlatform: (platform: PodcastPlatform) => void;
}

export const PlatformCard: React.FC<PlatformCardProps> = ({
  platform,
  isFavorite,
  onToggleFavorite,
  onOpenPlatform,
}) => {
  const [copied, setCopied] = useState(false);

  const visual = PLATFORM_VISUAL_MAP[platform.id] ?? {
    icon: Mic,
    bgColor: platform.accentColor || '#1E293B',
  };
  const IconComponent = visual.icon;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(platform.url);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      const input = document.createElement('input');
      input.value = platform.url;
      document.body.appendChild(input);
      input.select();
      document.execCommand('copy');
      document.body.removeChild(input);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <article className="group flex flex-col justify-between bg-white border border-[#E2E5EB] rounded-xl p-5 transition-colors duration-150 hover:border-[#B6C0D0]">
      <div>
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-3.5 min-w-0">
            <div
              className="w-11 h-11 rounded-xl text-white flex items-center justify-center shrink-0 shadow-xs transition-transform duration-150 group-hover:scale-[1.03]"
              style={{backgroundColor: visual.bgColor}}
              aria-hidden="true"
            >
              <IconComponent className="w-5 h-5" strokeWidth={2} />
            </div>
            <div className="min-w-0">
              <div className="flex items-baseline gap-2">
                <span className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
                  {platform.index}
                </span>
                <h3 className="text-base font-semibold text-[#0F141B] truncate">
                  {platform.name}
                </h3>
              </div>
              <p className="mt-0.5 text-xs text-[#525866] truncate">
                {platform.region} <span aria-hidden="true">·</span> {platform.format}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => onToggleFavorite(platform.id)}
            aria-label={
              isFavorite
                ? `Убрать ${platform.name} из избранного`
                : `Добавить ${platform.name} в избранное`
            }
            aria-pressed={isFavorite}
            className={`w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-150 ${
              isFavorite
                ? 'bg-[#1D4ED8]/10 text-[#1D4ED8]'
                : 'text-[#64748B] hover:bg-[#F1F3F6] hover:text-[#0F141B]'
            }`}
          >
            <Bookmark className={`w-4 h-4 ${isFavorite ? 'fill-current' : ''}`} />
          </button>
        </div>

        <p className="mt-4 font-mono text-xs text-[#64748B] truncate" title={platform.url}>
          {platform.domain}
        </p>
      </div>

      <div className="mt-5 pt-4 border-t border-[#F0F2F5] flex items-center justify-between gap-3">
        <a
          href={platform.url}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => onOpenPlatform(platform)}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-lg bg-[#0F141B] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          <span>Слушать</span>
          <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
        </a>

        <button
          type="button"
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg text-xs font-medium text-[#475569] hover:text-[#0F141B] hover:bg-[#F1F3F6] transition-colors duration-150 whitespace-nowrap shrink-0"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-[#15803D]" aria-hidden="true" />
              <span className="text-[#15803D]">Скопировано</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Копировать</span>
            </>
          )}
        </button>
      </div>
    </article>
  );
};
