import { useState } from 'react';
import { Bell, Folder, Home, Layers, Search, Shield, Sparkles } from 'lucide-react';
import Badges from '../ui/badges';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const FULL_TRAIL = [
  { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
  { label: 'Workspace', href: '#', icon: <Folder size={14} strokeWidth={1.5} /> },
  { label: 'Components', href: '#', icon: <Layers size={14} strokeWidth={1.5} /> },
  { label: 'Security', href: '#', icon: <Shield size={14} strokeWidth={1.5} /> },
  { label: 'Audit log' },
];

const BreadcrumbsUi = () => {
  const [depth, setDepth] = useState(4);
  const [size, setSize] = useState('md');
  const [variant, setVariant] = useState('ghost');
  const [sep, setSep] = useState('/');

  const activeItems = FULL_TRAIL.slice(0, depth).map((item, idx, arr) =>
    idx === arr.length - 1 ? { label: item.label, icon: item.icon } : item
  );

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Breadcrumbs
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            App-header navigation chrome, solid trays, custom dividers, and depth controls
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Breadcrumbs' },
          ]}
        />
      </div>

      {/* App Chrome Mockups */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-4 items-stretch">
        <Card padding="p-0" variant="elevated" className="overflow-hidden">
          <div className="px-5 py-3.5 border-b border-zinc-950/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3 bg-zinc-50/70 dark:bg-white/5">
            <Breadcrumb items={FULL_TRAIL.slice(0, 4)} />
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs text-zinc-500 dark:text-zinc-400 border border-zinc-950/10 dark:border-white/10">
                <Search size={12} strokeWidth={1.5} />
                ⌘K
              </span>
              <Bell size={15} strokeWidth={1.5} className="text-zinc-500 dark:text-zinc-400" />
            </div>
          </div>
          <div className="p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Ghost header frame</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Low-contrast inline path directly inside an application topbar
              </p>
            </div>
            <Badges variant="soft" color="primary" size="xs" rounded="pill">Ghost</Badges>
          </div>
        </Card>

        <Card padding="p-0" variant="ambient" className="overflow-hidden">
          <div className="px-5 py-3.5 border-b border-zinc-950/10 dark:border-white/10 flex flex-wrap items-center justify-between gap-3">
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} variant="solid" />
            <Badges variant="soft" color="teal" size="xs" rounded="pill" leftIcon={<Sparkles size={11} strokeWidth={1.5} />}>
              Live route
            </Badges>
          </div>
          <div className="p-5 flex items-center justify-between gap-4">
            <div>
              <h2 className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Solid container tray</h2>
              <p className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                Enclosed pill surface that separates hierarchy from dense content below
              </p>
            </div>
            <Badges variant="outline" color="secondary" size="xs" rounded="pill">Solid</Badges>
          </div>
        </Card>
      </div>

      {/* Interactive Path Customizer */}
      <Card
        title="Interactive trail customizer"
        subtitle="Adjust hierarchy depth, separator glyph, surface style, and scale"
      >
        <div className="space-y-6">
          <InnerCard variant="glass" padding="p-5" className="flex items-center justify-between flex-wrap gap-4">
            <Breadcrumb
              items={activeItems}
              variant={variant}
              size={size}
              separator={<span className="text-zinc-400 dark:text-zinc-500 px-0.5">{sep}</span>}
            />
            <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
              depth:{depth} · {variant} · {size}
            </span>
          </InnerCard>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Depth</div>
              <div className="flex gap-1.5">
                {[2, 3, 4, 5].map((n) => (
                  <button
                    key={n}
                    type="button"
                    onClick={() => setDepth(n)}
                    className={`px-3 py-1 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                      depth === n
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {n}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Surface</div>
              <div className="flex gap-1.5">
                {['ghost', 'solid'].map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setVariant(v)}
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                      variant === v
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Separator</div>
              <div className="flex gap-1.5">
                {['/', '›', '→', '•'].map((glyph) => (
                  <button
                    key={glyph}
                    type="button"
                    onClick={() => setSep(glyph)}
                    className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                      sep === glyph
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {glyph}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Scale</div>
              <div className="flex gap-1.5">
                {['sm', 'md', 'lg'].map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setSize(s)}
                    className={`px-3 py-1 rounded-full text-xs font-mono uppercase border transition-colors cursor-pointer ${
                      size === s
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      </Card>

      {/* Size & Separator Reference */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <Card variant="subtle" title="Typography scale" subtitle="Compact, balanced, and hero breadcrumbs">
          <div className="space-y-4">
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} size="sm" />
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} size="md" />
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} size="lg" />
          </div>
        </Card>

        <Card variant="subtle" title="Custom divider specimens" subtitle="Slash, directional arrow, and dot separators">
          <div className="space-y-4">
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} separator={<span className="text-zinc-400">/</span>} />
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} separator={<span className="text-zinc-400">→</span>} />
            <Breadcrumb items={FULL_TRAIL.slice(0, 3)} separator={<span className="text-zinc-400">•</span>} />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default BreadcrumbsUi;
