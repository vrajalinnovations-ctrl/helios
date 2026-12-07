import { useState } from 'react';
import { Home } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Spinner from '../ui/spinner';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl'];

const TYPES = [
  'ring',
  'dual-ring',
  'hologram',
  'dots',
  'neural',
  'bounce',
  'stock',
  'matrix',
  'wave',
  'pulseBars',
  'modernStock',
  'bars',
  'pulse',
  'ripple',
  'grid',
  'orbit',
  'comet',
  'hourglass',
  'infinity',
  'circle-dots',
  'arc',
  'radar',
  'helix',
  'aurora',
];

const SpinnerUi = () => {
  const [activeType, setActiveType] = useState('hologram');
  const [activeColor, setActiveColor] = useState('primary');
  const [activeSize, setActiveSize] = useState('lg');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Spinners
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Interactive motion stage, 24 indicator styles, and labeled async loaders
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Spinners' },
          ]}
        />
      </div>

      {/* Motion Stage + Clickable 24-Type Matrix */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-4 h-full"
          title="Motion stage"
          subtitle="Select any type from the gallery to inspect scale and color"
        >
          <div className="space-y-5">
            <InnerCard variant="glass" padding="p-8" className="flex flex-col items-center justify-center gap-4 min-h-44">
              <Spinner type={activeType} color={activeColor} size={activeSize} />
              <div className="text-center">
                <div className="text-sm font-medium capitalize text-zinc-900 dark:text-zinc-100">{activeType}</div>
                <div className="text-xs font-mono text-zinc-500 dark:text-zinc-400 mt-0.5">
                  {activeColor} · {activeSize}
                </div>
              </div>
            </InnerCard>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Scale</div>
              <div className="flex flex-wrap gap-1.5">
                {SIZES.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => setActiveSize(s)}
                    className={`px-2.5 py-1 rounded-full text-xs font-mono uppercase border cursor-pointer transition-colors ${
                      activeSize === s
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Color token</div>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setActiveColor(c)}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border cursor-pointer transition-colors ${
                      activeColor === c
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card
          variant="elevated"
          className="xl:col-span-8 h-full"
          title="All 24 animation styles"
          subtitle="Click any indicator tile to inspect it on the stage"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
            {TYPES.map((type) => {
              const selected = activeType === type;
              return (
                <button
                  key={type}
                  type="button"
                  onClick={() => setActiveType(type)}
                  className={`flex flex-col items-center justify-center gap-3 p-4 rounded-xl border text-center transition-colors cursor-pointer ${
                    selected
                      ? 'bg-primary/10 border-primary/40 text-zinc-900 dark:text-zinc-100'
                      : 'bg-zinc-50/80 border-zinc-950/10 hover:bg-zinc-100/80 dark:bg-white/5 dark:border-white/10 dark:hover:bg-white/10'
                  }`}
                >
                  <Spinner type={type} color={activeColor} size="md" />
                  <span className="text-xs font-mono text-zinc-600 dark:text-zinc-300 truncate max-w-full">
                    {type}
                  </span>
                </button>
              );
            })}
          </div>
        </Card>
      </div>

      {/* Bottom Comparison Strip */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
        <Card className="h-full" title="Size progression" subtitle="xs through xl scale">
          <div className="flex flex-wrap items-center justify-between gap-4 pt-2">
            {SIZES.map((s) => (
              <div key={s} className="flex flex-col items-center gap-2">
                <Spinner type={activeType} size={s} color="info" />
                <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{s}</span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="h-full" title="With inline labels" subtitle="Status paired loaders">
          <div className="flex flex-wrap items-center gap-6 pt-2">
            <Spinner type="dual-ring" color="purple" showLabel label="Loading" />
            <Spinner type="dots" color="teal" showLabel />
            <Spinner type="ring" color="primary" showLabel label="Syncing" />
          </div>
        </Card>

        <Card variant="subtle" className="h-full" title="Selected type color sweep" subtitle={`All ten tokens for ${activeType}`}>
          <div className="grid grid-cols-5 gap-3 pt-1">
            {COLORS.map((c) => (
              <div key={c} className="flex flex-col items-center gap-1.5">
                <Spinner type={activeType} color={c} size="sm" />
                <span className="text-xs text-zinc-500 dark:text-zinc-400 truncate max-w-full">{c}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default SpinnerUi;
