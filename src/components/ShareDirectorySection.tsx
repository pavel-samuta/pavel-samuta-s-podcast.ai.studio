import React, {useMemo, useState} from 'react';
import {Check, Copy, Link2} from 'lucide-react';
import {
  CATEGORY_SECTIONS,
  PODCAST_PLATFORMS,
  PODOMATIC_HOME_URL,
  PodcastPlatform,
} from '../data/platforms';

type ExportFormat = 'text' | 'markdown' | 'urls';
type ExportScope = 'all' | 'main' | 'cis' | 'catalogs' | 'favorites';

interface ShareDirectorySectionProps {
  favoriteIds: string[];
}

export const ShareDirectorySection: React.FC<ShareDirectorySectionProps> = ({favoriteIds}) => {
  const [format, setFormat] = useState<ExportFormat>('text');
  const [scope, setScope] = useState<ExportScope>('all');
  const [copiedList, setCopiedList] = useState(false);
  const [copiedPageUrl, setCopiedPageUrl] = useState(false);

  const scopedPlatforms = useMemo<PodcastPlatform[]>(() => {
    if (scope === 'all') return PODCAST_PLATFORMS;
    if (scope === 'favorites') {
      return PODCAST_PLATFORMS.filter((item) => favoriteIds.includes(item.id));
    }
    return PODCAST_PLATFORMS.filter((item) => item.category === scope);
  }, [scope, favoriteIds]);

  const formattedOutput = useMemo(() => {
    if (scopedPlatforms.length === 0) {
      return 'Список пуст. Выберите другой раздел или добавьте площадки в избранное.';
    }

    if (format === 'urls') {
      return scopedPlatforms.map((item) => item.url).join('\n');
    }

    if (format === 'markdown') {
      if (scope === 'all') {
        const blocks = CATEGORY_SECTIONS.map((section) => {
          const items = scopedPlatforms
            .filter((p) => p.category === section.id)
            .map((p) => `- [${p.name}](${p.url})`)
            .join('\n');
          return `### ${section.title}\n${items}`;
        });
        return `## Подкаст «[Pavel Samuta's Podcast | Блог инженера Павла Самуты](${PODOMATIC_HOME_URL})»\n\n${blocks.join('\n\n')}`;
      }
      return scopedPlatforms.map((p) => `- [${p.name}](${p.url})`).join('\n');
    }

    // Default: plain text for Telegram / YouTube show notes
    if (scope === 'all') {
      const blocks = CATEGORY_SECTIONS.map((section) => {
        const items = scopedPlatforms
          .filter((p) => p.category === section.id)
          .map((p) => `— ${p.name}: ${p.url}`)
          .join('\n');
        return `${section.title}:\n${items}`;
      });
      return `Подкаст «Pavel Samuta's Podcast | Блог инженера Павла Самуты» (${PODOMATIC_HOME_URL}) — слушать на всех платформах\n\n${blocks.join('\n\n')}`;
    }

    return scopedPlatforms.map((p) => `— ${p.name}: ${p.url}`).join('\n');
  }, [format, scope, scopedPlatforms]);

  const copyText = async (text: string, onSuccess: () => void) => {
    try {
      await navigator.clipboard.writeText(text);
      onSuccess();
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      onSuccess();
    }
  };

  const handleCopyList = () => {
    if (scopedPlatforms.length === 0) return;
    copyText(formattedOutput, () => {
      setCopiedList(true);
      setTimeout(() => setCopiedList(false), 2000);
    });
  };

  const handleCopyPageUrl = () => {
    copyText(window.location.href, () => {
      setCopiedPageUrl(true);
      setTimeout(() => setCopiedPageUrl(false), 2000);
    });
  };

  return (
    <section id="share" className="py-16 lg:py-24 border-t border-[#E2E5EB]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-xs text-[#64748B] tracking-wide">
              Экспорт ссылок
            </p>
            <h2 className="mt-3 text-2xl sm:text-3xl font-bold tracking-tight text-[#0F141B] text-balance">
              Поделиться списком площадок
            </h2>
            <p className="mt-4 text-[15px] leading-relaxed text-[#525866]">
              Скопируйте готовый набор ссылок для описания выпуска, поста в Telegram или пересылки
              коллегам в нужном формате.
            </p>

            <div className="mt-8 space-y-6">
              <div>
                <p className="text-xs font-semibold text-[#0F141B] mb-2.5">
                  Раздел каталога
                </p>
                <div className="flex flex-wrap gap-1.5 p-1 bg-[#ECEEF2] rounded-xl">
                  {(
                    [
                      {id: 'all', label: `Все (${PODCAST_PLATFORMS.length})`},
                      {id: 'main', label: 'Основные'},
                      {id: 'cis', label: 'РФ и СНГ'},
                      {id: 'catalogs', label: 'Каталоги'},
                      {id: 'favorites', label: `Избранное (${favoriteIds.length})`},
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setScope(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        scope === item.id
                          ? 'bg-white text-[#0F141B] shadow-xs'
                          : 'text-[#525866] hover:text-[#0F141B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-xs font-semibold text-[#0F141B] mb-2.5">
                  Формат вывода
                </p>
                <div className="inline-flex flex-wrap gap-1.5 p-1 bg-[#ECEEF2] rounded-xl">
                  {(
                    [
                      {id: 'text', label: 'Текст / Telegram'},
                      {id: 'markdown', label: 'Markdown'},
                      {id: 'urls', label: 'Только URL'},
                    ] as const
                  ).map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setFormat(item.id)}
                      className={`px-3 py-1.5 text-xs font-medium rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 ${
                        format === item.id
                          ? 'bg-white text-[#0F141B] shadow-xs'
                          : 'text-[#525866] hover:text-[#0F141B]'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleCopyList}
                  disabled={scopedPlatforms.length === 0}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#1D4ED8] text-white text-sm font-medium hover:bg-[#1E40AF] disabled:opacity-45 disabled:cursor-not-allowed transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {copiedList ? (
                    <>
                      <Check className="w-4 h-4" aria-hidden="true" />
                      <span>Список скопирован</span>
                    </>
                  ) : (
                    <>
                      <Copy className="w-4 h-4" aria-hidden="true" />
                      <span>Копировать список</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={handleCopyPageUrl}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-white border border-[#E2E5EB] text-[#0F141B] text-sm font-medium hover:border-[#B6C0D0] transition-colors duration-150 whitespace-nowrap shrink-0"
                >
                  {copiedPageUrl ? (
                    <>
                      <Check className="w-4 h-4 text-[#15803D]" aria-hidden="true" />
                      <span className="text-[#15803D]">Адрес скопирован</span>
                    </>
                  ) : (
                    <>
                      <Link2 className="w-4 h-4 text-[#525866]" aria-hidden="true" />
                      <span>Ссылка на каталог</span>
                    </>
                  )}
                </button>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-white border border-[#E2E5EB] rounded-2xl overflow-hidden">
              <div className="px-5 py-3.5 border-b border-[#E2E5EB] flex items-center justify-between gap-4 bg-[#FAFBFD]">
                <span className="font-mono text-xs text-[#525866] truncate">
                  Предпросмотр экспорта · {scopedPlatforms.length} пл.
                </span>
                <span className="font-mono text-xs text-[#64748B] tabular-nums shrink-0">
                  {format === 'text' ? 'TXT' : format === 'markdown' ? 'MD' : 'URL'}
                </span>
              </div>
              <pre className="p-5 font-mono text-xs leading-relaxed text-[#1E293B] overflow-x-auto max-h-96 whitespace-pre-wrap break-all">
                {formattedOutput}
              </pre>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
