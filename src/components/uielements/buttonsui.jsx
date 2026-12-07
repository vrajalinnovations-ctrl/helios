import { useState } from 'react';
import {
  Activity,
  Archive,
  ArrowRight,
  Check,
  Download,
  Heart,
  Home,
  MessageCircle,
  Plus,
  Search,
  Send,
  Settings,
  ShieldCheck,
  SlidersHorizontal,
  Trash2,
  X,
} from 'lucide-react';
import Button from '../ui/buttons';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const INTENTS = [
  { key: 'primary', label: 'Primary' },
  { key: 'buy', label: 'Success' },
  { key: 'sell', label: 'Danger' },
  { key: 'warning', label: 'Warning' },
  { key: 'neutral', label: 'Neutral' },
  { key: 'purple', label: 'Purple' },
  { key: 'pink', label: 'Pink' },
  { key: 'teal', label: 'Teal' },
  { key: 'indigo', label: 'Indigo' },
  { key: 'cyan', label: 'Cyan' },
];

const VARIANTS = ['solid', 'outline', 'soft', 'ghost'];
const SIZES = ['xs', 'sm', 'md', 'lg'];
const RADII = [
  { key: 'default', label: 'Default' },
  { key: 'md', label: 'Medium' },
  { key: 'xl', label: 'Large' },
  { key: 'full', label: 'Pill' },
];

const ButtonUi = () => {
  const [variant, setVariant] = useState('solid');
  const [intent, setIntent] = useState('primary');
  const [size, setSize] = useState('md');
  const [rounded, setRounded] = useState('xl');
  const [loading, setLoading] = useState(false);
  const [disabled, setDisabled] = useState(false);
  const [fullWidth, setFullWidth] = useState(false);
  const [activeSurfaceTab, setActiveSurfaceTab] = useState('solid');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Buttons
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Interactive action workbench, semantic intent tokens, and toolbar controls
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Buttons' },
          ]}
        />
      </div>

      {/* Workbench + Contextual Workflow & Icons */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Interactive workbench"
          subtitle="Configure surface, intent, and state live"
        >
          <div className="space-y-4">
            <InnerCard variant="glass" padding="p-5" className="flex flex-col items-center justify-center gap-3 min-h-28">
              <div className={fullWidth ? 'w-full' : 'flex flex-wrap items-center justify-center gap-3'}>
                <Button
                  intent={intent}
                  variant={variant}
                  size={size}
                  rounded={rounded}
                  loading={loading}
                  disabled={disabled}
                  fullWidth={fullWidth}
                  leftIcon={<Send size={15} strokeWidth={1.5} />}
                >
                  Deploy release
                </Button>
                {!fullWidth && (
                  <Button
                    intent={intent}
                    variant={variant}
                    size={size}
                    rounded={rounded}
                    loading={loading}
                    disabled={disabled}
                    iconOnly
                    aria-label="Quick action"
                  >
                    <Plus size={16} strokeWidth={1.5} />
                  </Button>
                )}
              </div>
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {variant} · {intent} · {size} · {rounded}
              </span>
            </InnerCard>

            <div className="space-y-3">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Variant</div>
                <div className="flex flex-wrap gap-1.5">
                  {VARIANTS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer border ${
                        variant === v
                          ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                          : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 hover:text-zinc-900 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10 dark:hover:text-zinc-100'
                      }`}
                    >
                      {v}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Intent</div>
                <div className="flex flex-wrap gap-1.5">
                  {INTENTS.map((item) => (
                    <button
                      key={item.key}
                      type="button"
                      onClick={() => setIntent(item.key)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                        intent === item.key
                          ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                          : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 hover:text-zinc-900 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10 dark:hover:text-zinc-100'
                      }`}
                    >
                      {item.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Size</div>
                  <div className="flex flex-wrap gap-1.5">
                    {SIZES.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSize(s)}
                        className={`px-2.5 py-1 rounded-full text-xs font-mono uppercase transition-colors cursor-pointer border ${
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

                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Radius</div>
                  <div className="flex flex-wrap gap-1.5">
                    {RADII.map((r) => (
                      <button
                        key={r.key}
                        type="button"
                        onClick={() => setRounded(r.key)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                          rounded === r.key
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                        }`}
                      >
                        {r.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-2">
                {[
                  { label: 'Loading', active: loading, toggle: () => setLoading((p) => !p) },
                  { label: 'Disabled', active: disabled, toggle: () => setDisabled((p) => !p) },
                  { label: 'Full width', active: fullWidth, toggle: () => setFullWidth((p) => !p) },
                ].map((flag) => (
                  <button
                    key={flag.label}
                    type="button"
                    onClick={flag.toggle}
                    className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer border ${
                      flag.active
                        ? 'bg-primary/15 text-primary border-primary/30'
                        : 'bg-transparent text-zinc-500 border-zinc-950/10 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {flag.label}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card
          variant="elevated"
          className="xl:col-span-7 h-full"
          title="Contextual workflow bar & icon controls"
          subtitle="Paired workspace actions, scale progression, loading indicators, and icon triggers"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <Button intent="primary" leftIcon={<ShieldCheck size={16} strokeWidth={1.5} />}>
                  Approve batch
                </Button>
                <Button intent="neutral" variant="outline" leftIcon={<Download size={16} strokeWidth={1.5} />}>
                  Export CSV
                </Button>
                <Button intent="indigo" variant="soft" rightIcon={<ArrowRight size={16} strokeWidth={1.5} />}>
                  Review queue
                </Button>
              </div>
              <div className="flex items-center gap-2">
                <Button intent="warning" variant="ghost" leftIcon={<Archive size={16} strokeWidth={1.5} />}>
                  Archive
                </Button>
                <Button intent="sell" variant="soft" leftIcon={<Trash2 size={16} strokeWidth={1.5} />}>
                  Revoke
                </Button>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <InnerCard variant="flat" padding="p-4">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Size scale</div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button size="xs" intent="primary">XS</Button>
                  <Button size="sm" intent="primary">Small</Button>
                  <Button size="md" intent="primary">Medium</Button>
                  <Button size="lg" intent="primary">Large</Button>
                </div>
              </InnerCard>

              <InnerCard variant="flat" padding="p-4">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Async & loading states</div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button loading intent="buy">Syncing</Button>
                  <Button loading intent="purple" variant="outline">Verifying</Button>
                  <Button loading intent="neutral" variant="ghost">Saving</Button>
                </div>
              </InnerCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-zinc-950/10 dark:border-white/10">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Solid icon actions</div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button iconOnly intent="buy" aria-label="Confirm"><Check size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="sell" aria-label="Dismiss"><X size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="warning" aria-label="Bookmark"><Heart size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="neutral" aria-label="Settings"><Settings size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="purple" aria-label="Messages"><MessageCircle size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="teal" aria-label="Metrics"><Activity size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly intent="indigo" aria-label="Filters"><SlidersHorizontal size={16} strokeWidth={1.5} /></Button>
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Outline icon actions</div>
                <div className="flex flex-wrap items-center gap-2">
                  <Button iconOnly variant="outline" intent="buy" aria-label="Approve"><Check size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="sell" aria-label="Remove"><Trash2 size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="neutral" aria-label="Search"><Search size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="purple" aria-label="Messages"><MessageCircle size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="pink" aria-label="Save"><Heart size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="teal" aria-label="Download"><Download size={16} strokeWidth={1.5} /></Button>
                  <Button iconOnly variant="outline" intent="cyan" aria-label="Activity"><Activity size={16} strokeWidth={1.5} /></Button>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Tabbed Intent Matrix */}
      <Card
        title="Semantic intent matrix"
        subtitle="Switch surface treatments across all ten color tokens"
        action={
          <div className="flex flex-wrap items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
            {[
              { key: 'solid', label: 'Solid' },
              { key: 'outline', label: 'Outline' },
              { key: 'soft', label: 'Soft' },
              { key: 'ghost', label: 'Ghost' },
              { key: 'pill', label: 'Pill' },
              { key: 'disabled', label: 'Disabled' },
            ].map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveSurfaceTab(tab.key)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  activeSurfaceTab === tab.key
                    ? 'bg-white text-zinc-900 shadow-xs dark:bg-white/15 dark:text-zinc-100'
                    : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        }
      >
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
          {INTENTS.map((item) => (
            <InnerCard key={item.key} variant="flat" padding="p-3" className="flex flex-col items-start justify-between gap-2.5">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{item.key}</span>
              <Button
                intent={item.key}
                variant={activeSurfaceTab === 'pill' || activeSurfaceTab === 'disabled' ? 'solid' : activeSurfaceTab}
                rounded={activeSurfaceTab === 'pill' ? 'full' : 'xl'}
                disabled={activeSurfaceTab === 'disabled'}
                fullWidth
              >
                {item.label}
              </Button>
            </InnerCard>
          ))}
        </div>
      </Card>
    </div>
  );
};

export default ButtonUi;
