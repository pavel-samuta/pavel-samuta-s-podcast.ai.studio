import React, {useEffect, useMemo, useState} from 'react';
import {
  ArrowUpRight,
  Bookmark,
  Check,
  Copy,
  Headphones,
  Menu,
  Mic,
  Search,
  X,
} from 'lucide-react';
import {
  CATEGORY_SECTIONS,
  PODCAST_PLATFORMS,
  PODOMATIC_HOME_URL,
  PlatformCategory,
  PodcastPlatform,
} from './data/platforms';
import {PlatformCard} from './components/PlatformCard';
import {ShareDirectorySection} from './components/ShareDirectorySection';

type FilterMode = 'all' | PlatformCategory | 'favorites';

const FAVORITES_STORAGE_KEY = 'pavel_samuta_podcast_favorites_v1';
const LAST_PLATFORM_STORAGE_KEY = 'pavel_samuta_podcast_last_platform_v1';

const HERO_IMAGE_PATH = '/assets/aistudio/pavel-samuta-casual-01-navy-burgundy-1x1_a98e9f3f.jpg';
const COVER_IMAGE_PATH = '/src/assets/images/engineering_podcast_cover_1796716987795.jpg';

export default function App() {
  const [filter, setFilter] = useState<FilterMode>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [copiedAllHero, setCopiedAllHero] = useState(false);
  const [heroImgError, setHeroImgError] = useState(false);
  const [coverImgError, setCoverImgError] = useState(false);

  const [favoriteIds, setFavoriteIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAVORITES_STORAGE_KEY);
      return saved ? (JSON.parse(saved) as string[]) : [];
    } catch {
      return [];
    }
  });

  const [lastOpenedId, setLastOpenedId] = useState<string | null>(() => {
    try {
      return localStorage.getItem(LAST_PLATFORM_STORAGE_KEY);
    } catch {
      return null;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem(FAVORITES_STORAGE_KEY, JSON.stringify(favoriteIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [favoriteIds]);

  const handleToggleFavorite = (id: string) => {
    setFavoriteIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleOpenPlatform = (platform: PodcastPlatform) => {
    setLastOpenedId(platform.id);
    try {
      localStorage.setItem(LAST_PLATFORM_STORAGE_KEY, platform.id);
    } catch {
      // Ignore storage errors
    }
  };

  const lastOpenedPlatform = useMemo(
    () => PODCAST_PLATFORMS.find((p) => p.id === lastOpenedId) ?? null,
    [lastOpenedId],
  );

  const filteredPlatforms = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    return PODCAST_PLATFORMS.filter((platform) => {
      if (filter === 'favorites' && !favoriteIds.includes(platform.id)) {
        return false;
      }
      if (filter !== 'all' && filter !== 'favorites' && platform.category !== filter) {
        return false;
      }
      if (!query) return true;
      return (
        platform.name.toLowerCase().includes(query) ||
        platform.region.toLowerCase().includes(query) ||
        platform.format.toLowerCase().includes(query) ||
        platform.domain.toLowerCase().includes(query)
      );
    });
  }, [filter, searchQuery, favoriteIds]);

  const handleCopyAllFromHero = async () => {
    const blocks = CATEGORY_SECTIONS.map((section) => {
      const items = PODCAST_PLATFORMS.filter((p) => p.category === section.id)
        .map((p) => `— ${p.name}: ${p.url}`)
        .join('\n');
      return `${section.title}:\n${items}`;
    });
    const fullText = `Подкаст «Pavel Samuta's Podcast | Блог инженера Павла Самуты» (${PODOMATIC_HOME_URL}) — слушать на всех платформах\n\n${blocks.join('\n\n')}`;

    try {
      await navigator.clipboard.writeText(fullText);
      setCopiedAllHero(true);
      setTimeout(() => setCopiedAllHero(false), 2000);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = fullText;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopiedAllHero(true);
      setTimeout(() => setCopiedAllHero(false), 2000);
    }
  };

  const navigateToSection = (targetFilter: FilterMode, sectionId: string) => {
    setFilter(targetFilter);
    setMobileNavOpen(false);
    const el = document.getElementById(sectionId);
    if (el) {
      el.scrollIntoView({behavior: 'smooth'});
    }
  };

  const counts = useMemo(
    () => ({
      all: PODCAST_PLATFORMS.length,
      main: PODCAST_PLATFORMS.filter((p) => p.category === 'main').length,
      cis: PODCAST_PLATFORMS.filter((p) => p.category === 'cis').length,
      catalogs: PODCAST_PLATFORMS.filter((p) => p.category === 'catalogs').length,
      favorites: favoriteIds.length,
    }),
    [favoriteIds],
  );

  const showGroupedSections = filter === 'all' && searchQuery.trim() === '';

  const flagshipLinks = useMemo(
    () =>
      PODCAST_PLATFORMS.filter((p) =>
        ['mave', 'spotify', 'apple-podcasts', 'yandex-music'].includes(p.id),
      ),
    [],
  );

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F9] text-[#0F141B]">
      {/* Top Bar: strict 3-zone contract */}
      <header className="sticky top-0 z-30 bg-[#F6F7F9]/95 backdrop-blur-sm border-b border-[#E2E5EB]">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          <a
            href="#top"
            className="text-base sm:text-lg font-bold tracking-tight text-[#0F141B] whitespace-nowrap shrink-0"
          >
            Pavel Samuta
          </a>

          <nav
            aria-label="Основная навигация"
            className="hidden md:flex items-center gap-7 text-sm font-medium text-[#525866]"
          >
            <a
              href="#platforms"
              onClick={() => setFilter('main')}
              className="hover:text-[#0F141B] transition-colors whitespace-nowrap shrink-0"
            >
              Основные
            </a>
            <a
              href="#platforms"
              onClick={() => setFilter('cis')}
              className="hover:text-[#0F141B] transition-colors whitespace-nowrap shrink-0"
            >
              РФ и СНГ
            </a>
            <a
              href="#platforms"
              onClick={() => setFilter('catalogs')}
              className="hover:text-[#0F141B] transition-colors whitespace-nowrap shrink-0"
            >
              Каталоги
            </a>
            <a
              href="#about"
              className="hover:text-[#0F141B] transition-colors whitespace-nowrap shrink-0"
            >
              О подкасте
            </a>
            <a
              href="#share"
              className="hover:text-[#0F141B] transition-colors whitespace-nowrap shrink-0"
            >
              Поделиться
            </a>
          </nav>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#platforms"
              className="hidden sm:inline-flex items-center px-4 py-2 rounded-lg bg-[#0F141B] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors duration-150 whitespace-nowrap shrink-0"
            >
              Слушать сейчас
            </a>
            <button
              type="button"
              onClick={() => setMobileNavOpen((prev) => !prev)}
              aria-label={mobileNavOpen ? 'Закрыть меню' : 'Открыть меню'}
              aria-expanded={mobileNavOpen}
              className="md:hidden w-10 h-10 rounded-lg border border-[#E2E5EB] bg-white flex items-center justify-center text-[#0F141B]"
            >
              {mobileNavOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {mobileNavOpen && (
          <div className="md:hidden border-t border-[#E2E5EB] bg-white px-4 py-4 space-y-2">
            <button
              type="button"
              onClick={() => navigateToSection('main', 'platforms')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F141B] hover:bg-[#F6F7F9]"
            >
              Основные платформы
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('cis', 'platforms')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F141B] hover:bg-[#F6F7F9]"
            >
              Российские и СНГ-платформы
            </button>
            <button
              type="button"
              onClick={() => navigateToSection('catalogs', 'platforms')}
              className="block w-full text-left px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F141B] hover:bg-[#F6F7F9]"
            >
              Дополнительные каталоги
            </button>
            <a
              href="#about"
              onClick={() => setMobileNavOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F141B] hover:bg-[#F6F7F9]"
            >
              О подкасте
            </a>
            <a
              href="#share"
              onClick={() => setMobileNavOpen(false)}
              className="block px-3 py-2.5 rounded-lg text-sm font-medium text-[#0F141B] hover:bg-[#F6F7F9]"
            >
              Поделиться списком
            </a>
          </div>
        )}
      </header>

      <main id="top" className="flex-1">
        {/* Hero Split Section */}
        <section className="pt-10 pb-12 lg:pt-16 lg:pb-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
              <div className="lg:col-span-7 flex flex-col justify-between py-1">
                <div>
                  <p className="text-xs font-medium text-[#525866]">
                    Подкаст <span aria-hidden="true">·</span> Блог инженера{' '}
                    <span aria-hidden="true">·</span> {counts.all} площадок
                  </p>

                  <h1 className="mt-4 text-[clamp(2.25rem,4vw,3.5rem)] font-bold tracking-tight leading-[1.08] text-[#0F141B] text-balance">
                    <a
                      href={PODOMATIC_HOME_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#1D4ED8] transition-colors duration-150"
                    >
                      Pavel Samuta&apos;s Podcast
                    </a>
                  </h1>

                  <p className="mt-3 font-serif text-xl sm:text-2xl text-[#334155] leading-snug">
                    Блог инженера Павла Самуты — слушать на всех платформах
                  </p>

                  <p className="mt-5 text-[15px] sm:text-base leading-relaxed text-[#525866] max-w-[60ch]">
                    Единый каталог подкаста для слушателей в любой стране: международные
                    стриминги, российские и СНГ-сервисы и независимые подкаст-плееры. Выбирайте
                    удобную площадку или копируйте готовые ссылки.
                  </p>
                </div>

                <div className="mt-8 pt-4 flex flex-wrap items-center gap-3">
                  <a
                    href="#platforms"
                    className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    <Headphones className="w-4 h-4" aria-hidden="true" />
                    <span>Выбрать платформу</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleCopyAllFromHero}
                    className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-lg bg-white border border-[#E2E5EB] text-[#0F141B] text-sm font-medium hover:border-[#B6C0D0] transition-colors duration-150 whitespace-nowrap shrink-0"
                  >
                    {copiedAllHero ? (
                      <>
                        <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                        <span className="text-[#15803D]">Все {counts.all} ссылок скопированы</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-4 h-4 text-[#525866]" aria-hidden="true" />
                        <span>Скопировать все ссылки</span>
                      </>
                    )}
                  </button>

                  <a
                    href={PODOMATIC_HOME_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-medium text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>Podomatic</span>
                    <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div className="lg:col-span-5">
                <div className="relative aspect-square lg:aspect-auto lg:h-full min-h-[340px] max-h-[460px] lg:max-h-none rounded-2xl overflow-hidden border border-[#E2E5EB] bg-[#161B22]">
                  {!heroImgError ? (
                    <img
                      src={HERO_IMAGE_PATH}
                      alt="Павел Самута — инженер и автор подкаста «Pavel Samuta's Podcast»"
                      referrerPolicy="no-referrer"
                      onError={() => setHeroImgError(true)}
                      className="w-full h-full object-cover object-top"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-gradient-to-br from-[#161B22] to-[#0F141B] text-white">
                      <Mic className="w-10 h-10 text-white/75 mb-3" aria-hidden="true" />
                      <p className="font-semibold text-base">
                        Pavel Samuta&apos;s Podcast
                      </p>
                      <p className="text-xs text-white/65 mt-1">
                        Блог инженера Павла Самуты
                      </p>
                    </div>
                  )}
                  <div
                    className="absolute inset-x-0 bottom-0 p-5 sm:p-6 bg-gradient-to-t from-black/85 via-black/40 to-transparent"
                    aria-hidden="true"
                  >
                    <p className="font-mono text-xs text-white/90">
                      Павел Самута · Автор подкаста
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Full-width 4-column Strip below Hero Split */}
            <div className="mt-12 grid grid-cols-2 lg:grid-cols-4 border-y border-[#E2E5EB] bg-white rounded-xl overflow-hidden divide-y lg:divide-y-0 lg:divide-x divide-[#E2E5EB]">
              <div className="p-5 sm:p-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F141B] tabular-nums">
                  {counts.all}
                </p>
                <p className="mt-1 text-xs text-[#525866]">Проверенных площадок</p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F141B] tabular-nums">
                  {counts.main}
                </p>
                <p className="mt-1 text-xs text-[#525866]">Основных сервисов</p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F141B] tabular-nums">
                  {counts.cis}
                </p>
                <p className="mt-1 text-xs text-[#525866]">Платформ в РФ и СНГ</p>
              </div>
              <div className="p-5 sm:p-6">
                <p className="font-mono text-2xl sm:text-3xl font-semibold text-[#0F141B] tabular-nums">
                  {counts.catalogs}
                </p>
                <p className="mt-1 text-xs text-[#525866]">Дополнительных каталога</p>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Platforms Directory */}
        <section id="platforms" className="py-12 lg:py-16">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-[#E2E5EB]">
              <div>
                <p className="font-mono text-xs text-[#64748B]">Каталог площадок</p>
                <h2 className="mt-2 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F141B]">
                  Где слушать подкаст
                </h2>
              </div>

              {lastOpenedPlatform && (
                <div className="flex items-center gap-3 text-xs text-[#525866]">
                  <span>Недавно открыто:</span>
                  <a
                    href={lastOpenedPlatform.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8] hover:underline whitespace-nowrap shrink-0"
                  >
                    <span>{lastOpenedPlatform.name}</span>
                    <ArrowUpRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>

            {/* Filter & Search Toolbar */}
            <div className="mt-6 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
              <div
                role="tablist"
                aria-label="Фильтр платформ"
                className="flex flex-wrap items-center gap-1 p-1 bg-[#ECEEF2] rounded-xl"
              >
                {(
                  [
                    {id: 'all', label: `Все (${counts.all})`},
                    {id: 'main', label: `Основные (${counts.main})`},
                    {id: 'cis', label: `РФ и СНГ (${counts.cis})`},
                    {id: 'catalogs', label: `Каталоги (${counts.catalogs})`},
                    {id: 'favorites', label: `Избранное (${counts.favorites})`},
                  ] as const
                ).map((tab) => (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={filter === tab.id}
                    onClick={() => setFilter(tab.id)}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                      filter === tab.id
                        ? 'bg-white text-[#0F141B] shadow-xs'
                        : 'text-[#525866] hover:text-[#0F141B]'
                    }`}
                  >
                    {tab.label}
                  </button>
                ))}
              </div>

              <div className="relative w-full lg:w-80">
                <Search
                  className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
                  aria-hidden="true"
                />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Поиск по названию или региону..."
                  aria-label="Поиск платформ"
                  className="w-full pl-10 pr-9 py-2.5 bg-white border border-[#E2E5EB] rounded-xl text-sm text-[#0F141B] placeholder:text-[#94A3B8] focus:border-[#1D4ED8] focus:outline-none transition-colors"
                />
                {searchQuery && (
                  <button
                    type="button"
                    onClick={() => setSearchQuery('')}
                    aria-label="Очистить поиск"
                    className="absolute right-2.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-md flex items-center justify-center text-[#64748B] hover:text-[#0F141B] hover:bg-[#F1F3F6]"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>
            </div>

            {/* Platform Grid(s) */}
            {filteredPlatforms.length === 0 ? (
              <div className="mt-10 bg-white border border-[#E2E5EB] rounded-2xl p-10 text-center">
                <Bookmark
                  className="w-8 h-8 text-[#94A3B8] mx-auto mb-3"
                  aria-hidden="true"
                />
                <h3 className="text-base font-semibold text-[#0F141B]">
                  {filter === 'favorites' && searchQuery === ''
                    ? 'В избранном пока нет площадок'
                    : 'Ничего не найдено'}
                </h3>
                <p className="mt-2 text-sm text-[#525866] max-w-md mx-auto">
                  {filter === 'favorites' && searchQuery === ''
                    ? 'Нажмите на значок закладки на карточке любой платформы, чтобы быстро возвращаться к ней.'
                    : 'Попробуйте изменить поисковый запрос или переключиться на просмотр всех платформ.'}
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setFilter('all');
                    setSearchQuery('');
                  }}
                  className="mt-5 inline-flex items-center px-4 py-2 rounded-lg bg-[#0F141B] text-white text-xs font-medium hover:bg-[#1D4ED8] transition-colors"
                >
                  Показать все {counts.all} платформ
                </button>
              </div>
            ) : showGroupedSections ? (
              <div className="mt-10 space-y-14">
                {CATEGORY_SECTIONS.map((section) => {
                  const sectionItems = filteredPlatforms.filter(
                    (p) => p.category === section.id,
                  );
                  return (
                    <div key={section.id} id={`section-${section.id}`}>
                      <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 mb-6">
                        <h3 className="text-lg sm:text-xl font-semibold text-[#0F141B]">
                          {section.index}. {section.title}
                        </h3>
                        <p className="text-xs sm:text-sm text-[#525866]">
                          {section.subtitle} <span aria-hidden="true">·</span>{' '}
                          <span className="font-mono tabular-nums">{sectionItems.length}</span>
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                        {sectionItems.map((platform) => (
                          <PlatformCard
                            key={platform.id}
                            platform={platform}
                            isFavorite={favoriteIds.includes(platform.id)}
                            onToggleFavorite={handleToggleFavorite}
                            onOpenPlatform={handleOpenPlatform}
                          />
                        ))}
                      </div>
                    </div>
                  );
                })}
              </div>
            ) : (
              <div className="mt-8">
                <p className="text-xs text-[#525866] mb-5">
                  Показано площадок:{' '}
                  <span className="font-mono font-medium text-[#0F141B] tabular-nums">
                    {filteredPlatforms.length}
                  </span>
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
                  {filteredPlatforms.map((platform) => (
                    <PlatformCard
                      key={platform.id}
                      platform={platform}
                      isFavorite={favoriteIds.includes(platform.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onOpenPlatform={handleOpenPlatform}
                    />
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* About & Flagship Editorial Section */}
        <section id="about" className="py-16 lg:py-24 border-t border-[#E2E5EB] bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
              <div className="lg:col-span-5">
                <div className="h-72 sm:h-96 lg:h-full min-h-[320px] rounded-2xl overflow-hidden border border-[#E2E5EB] bg-[#161B22]">
                  {!coverImgError ? (
                    <img
                      src={COVER_IMAGE_PATH}
                      alt="Детали инженерного микрофона и чертежных инструментов на сланцевой поверхности"
                      referrerPolicy="no-referrer"
                      onError={() => setCoverImgError(true)}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <div className="w-full h-full flex flex-col items-center justify-center p-8 text-center bg-[#161B22] text-white">
                      <Headphones className="w-10 h-10 text-white/75 mb-3" aria-hidden="true" />
                      <p className="font-semibold text-base">Блог инженера Павла Самуты</p>
                    </div>
                  )}
                </div>
              </div>

              <div className="lg:col-span-7 flex flex-col justify-between py-1">
                <div>
                  <p className="font-mono text-xs text-[#64748B]">О подкасте</p>
                  <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F141B] text-balance">
                    Блог инженера Павла Самуты в аудиоформате
                  </h2>
                  <p className="mt-4 font-serif text-lg text-[#334155] leading-relaxed">
                    «Pavel Samuta&apos;s Podcast | Блог инженера Павла Самуты» — авторский подкаст об
                    инженерной практике, разработке, системном подходе и личном опыте.
                  </p>
                  <p className="mt-4 text-[15px] leading-relaxed text-[#525866]">
                    Выпуски публикуются одновременно во всех ключевых международных и российских
                    подкаст-экосистемах: от Spotify, Apple Podcasts и YouTube Music до Яндекс Музыки,
                    Литрес, Звука, MyBook и платформы Mave.
                  </p>
                </div>

                <div className="mt-8 pt-6 border-t border-[#E2E5EB]">
                  <p className="text-xs font-semibold text-[#0F141B] mb-4">
                    Быстрый переход на ключевые площадки
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {flagshipLinks.map((item) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={() => handleOpenPlatform(item)}
                        className="flex items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#F6F7F9] border border-[#E2E5EB] hover:border-[#1D4ED8] transition-colors duration-150"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-[#0F141B] truncate">
                            {item.name}
                          </p>
                          <p className="text-xs text-[#525866] truncate">{item.format}</p>
                        </div>
                        <ArrowUpRight className="w-4 h-4 text-[#525866] shrink-0" aria-hidden="true" />
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Share & Show-Notes Export */}
        <ShareDirectorySection favoriteIds={favoriteIds} />
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-[#E2E5EB] bg-white py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <p className="text-sm font-bold text-[#0F141B]">
              Pavel Samuta&apos;s Podcast | Блог инженера Павла Самуты
            </p>
            <p className="mt-1 text-xs text-[#525866]">
              © 2026 Павел Самута <span aria-hidden="true">·</span> {counts.all} официальных платформ
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-xs font-medium text-[#525866]">
            <a href="#platforms" className="hover:text-[#0F141B] transition-colors whitespace-nowrap">
              Все платформы
            </a>
            <a href="#about" className="hover:text-[#0F141B] transition-colors whitespace-nowrap">
              О подкасте
            </a>
            <a href="#share" className="hover:text-[#0F141B] transition-colors whitespace-nowrap">
              Поделиться
            </a>
            <a
              href={PODOMATIC_HOME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              Podomatic
            </a>
            <a
              href="https://pavelsamuta.mave.digital/"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-[#1D4ED8] transition-colors whitespace-nowrap"
            >
              Mave
            </a>
          </div>
        </div>
      </footer>
    </div>
  );
}
