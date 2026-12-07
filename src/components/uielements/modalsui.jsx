import { useState } from 'react';
import { Home, Layers, PanelRight, ShieldAlert, Sparkles } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Button from '../ui/buttons';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Modal from '../ui/modals';

const COLORS = ['primary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];
const VARIANTS = ['solid', 'outline', 'glass'];
const SIZES = ['sm', 'md', 'lg', 'xl'];
const POSITIONS = [
  { key: 'center', label: 'Center', mode: 'dialog', position: 'center' },
  { key: 'top', label: 'Top', mode: 'dialog', position: 'top' },
  { key: 'left', label: 'Drawer left', mode: 'drawer-left', position: 'center' },
  { key: 'right', label: 'Drawer right', mode: 'drawer-right', position: 'center' },
];
const TRANSITIONS = [
  { key: 'scale', label: 'Scale' },
  { key: 'fade', label: 'Fade' },
  { key: 'slide-up', label: 'Slide up' },
];

const VARIANT_BUTTON_MAP = {
  solid: 'solid',
  outline: 'outline',
  glass: 'soft',
};

const ModalsUi = () => {
  const [open, setOpen] = useState(false);
  const [cfg, setCfg] = useState({
    title: 'Workspace dialog',
    color: 'primary',
    variant: 'glass',
    size: 'md',
    mode: 'dialog',
    position: 'center',
    transition: 'scale',
  });

  const launch = (overrides) => {
    setCfg((prev) => ({ ...prev, ...overrides }));
    setOpen(true);
  };

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Modals
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Interactive dialog configurator, anchored drawers, and preset triggers
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Modals' },
          ]}
        />
      </div>

      {/* Configurator Studio + Preset Scenarios */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Dialog configurator"
          subtitle="Compose surface, size, anchor position, and transition"
        >
          <div className="space-y-4">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Surface</div>
              <div className="flex flex-wrap gap-1.5">
                {VARIANTS.map((v) => (
                  <button
                    key={v}
                    type="button"
                    onClick={() => setCfg((prev) => ({ ...prev, variant: v }))}
                    className={`px-3 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                      cfg.variant === v
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {v}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Width</div>
                <div className="flex flex-wrap gap-1.5">
                  {SIZES.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => setCfg((prev) => ({ ...prev, size: s }))}
                      className={`px-2.5 py-1 rounded-full text-xs font-mono uppercase border transition-colors cursor-pointer ${
                        cfg.size === s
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
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Transition</div>
                <div className="flex flex-wrap gap-1.5">
                  {TRANSITIONS.map((t) => (
                    <button
                      key={t.key}
                      type="button"
                      onClick={() => setCfg((prev) => ({ ...prev, transition: t.key }))}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        cfg.transition === t.key
                          ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                          : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                      }`}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Placement & mode</div>
              <div className="flex flex-wrap gap-1.5">
                {POSITIONS.map((p) => {
                  const isActive = cfg.mode === p.mode && cfg.position === p.position;
                  return (
                    <button
                      key={p.key}
                      type="button"
                      onClick={() => setCfg((prev) => ({ ...prev, mode: p.mode, position: p.position }))}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        isActive
                          ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                          : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                      }`}
                    >
                      {p.label}
                    </button>
                  );
                })}
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Accent tone</div>
              <div className="flex flex-wrap gap-1.5">
                {COLORS.slice(0, 6).map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => setCfg((prev) => ({ ...prev, color: c }))}
                    className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                      cfg.color === c
                        ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                        : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                    }`}
                  >
                    {c}
                  </button>
                ))}
              </div>
            </div>

            <InnerCard variant="glass" padding="p-4" className="flex items-center justify-between gap-3">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
                {cfg.variant} · {cfg.size} · {cfg.position}
              </span>
              <Button
                intent={cfg.color}
                variant={VARIANT_BUTTON_MAP[cfg.variant]}
                size="sm"
                leftIcon={<Sparkles size={14} strokeWidth={1.5} />}
                onClick={() => launch({ title: `${cfg.variant} modal (${cfg.size})` })}
              >
                Launch preview
              </Button>
            </InnerCard>
          </div>
        </Card>

        <div className="xl:col-span-7 flex flex-col gap-4">
          <Card variant="elevated" title="Preset workflows" subtitle="Real dialog patterns with tailored anchors and emphasis">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <InnerCard variant="flat" padding="p-4" className="flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <ShieldAlert size={18} strokeWidth={1.5} className="text-rose-500" />
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Confirm revoke</div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Compact destructive confirmation dialog</p>
                </div>
                <Button
                  size="sm"
                  intent="danger"
                  variant="soft"
                  onClick={() => launch({ title: 'Revoke API key', variant: 'outline', color: 'danger', size: 'sm', mode: 'dialog', position: 'center', transition: 'scale' })}
                >
                  Open
                </Button>
              </InnerCard>

              <InnerCard variant="flat" padding="p-4" className="flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <Layers size={18} strokeWidth={1.5} className="text-primary" />
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Glass inspector</div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Blurred elevated preview sheet</p>
                </div>
                <Button
                  size="sm"
                  intent="primary"
                  variant="solid"
                  onClick={() => launch({ title: 'Allocation details', variant: 'glass', color: 'primary', size: 'lg', mode: 'dialog', position: 'center', transition: 'fade' })}
                >
                  Open
                </Button>
              </InnerCard>

              <InnerCard variant="flat" padding="p-4" className="flex flex-col justify-between gap-4">
                <div className="space-y-1.5">
                  <PanelRight size={18} strokeWidth={1.5} className="text-indigo-500" />
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100">Right drawer</div>
                  <p className="text-xs text-zinc-500 dark:text-zinc-400">Slide-in contextual activity panel</p>
                </div>
                <Button
                  size="sm"
                  intent="indigo"
                  variant="outline"
                  onClick={() => launch({ title: 'Audit activity', variant: 'solid', color: 'indigo', size: 'md', mode: 'drawer-right', position: 'center', transition: 'scale' })}
                >
                  Open
                </Button>
              </InnerCard>
            </div>
          </Card>

          <Card className="flex-1" title="All semantic intents" subtitle="One-click modal triggers across the color system">
            <div className="flex flex-wrap gap-2.5">
              {COLORS.map((c) => (
                <Button
                  key={c}
                  intent={c}
                  variant="soft"
                  size="sm"
                  onClick={() => launch({ title: `${c} dialog`, color: c, variant: 'glass', mode: 'dialog', position: 'center', transition: 'scale' })}
                >
                  {c.charAt(0).toUpperCase() + c.slice(1)}
                </Button>
              ))}
            </div>
          </Card>
        </div>
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title={cfg.title}
        color={cfg.color}
        variant={cfg.variant}
        size={cfg.size}
        mode={cfg.mode}
        position={cfg.position}
        transition={cfg.transition}
        primaryAction={{ label: 'Confirm', color: cfg.color, onClick: () => setOpen(false) }}
        secondaryAction={{ label: 'Cancel', variant: 'outline', color: 'secondary', onClick: () => setOpen(false) }}
      >
        <p>
          Preview modal configured with {cfg.variant} surface, {cfg.size} width, and {cfg.transition} transition.
        </p>
      </Modal>
    </div>
  );
};

export default ModalsUi;
