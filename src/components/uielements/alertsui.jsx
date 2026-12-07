import { useState } from 'react';
import { Home, RotateCcw } from 'lucide-react';
import Alert from '../ui/alerts';
import Breadcrumb from '../ui/breadcrumbs';
import Button from '../ui/buttons';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];

const FILTER_TABS = [
  { key: 'all', label: 'All styles' },
  { key: 'structured', label: 'Structured' },
  { key: 'solid', label: 'Solid' },
  { key: 'outline', label: 'Outline' },
  { key: 'soft', label: 'Soft' },
];

const AlertUi = () => {
  const [dismissed, setDismissed] = useState(() => new Set());
  const [activeFilter, setActiveFilter] = useState('all');
  const [previewColor, setPreviewColor] = useState('primary');
  const [previewMode, setPreviewMode] = useState('softIcon');

  const dismiss = (id) => {
    setDismissed((prev) => {
      const next = new Set(prev);
      next.add(id);
      return next;
    });
  };

  const restoreAll = () => setDismissed(new Set());

  const previewVariant =
    previewMode === 'softIcon' ? 'soft' : previewMode === 'outlineIcon' ? 'outline' : previewMode;
  const previewWithIcon = previewMode === 'softIcon' || previewMode === 'outlineIcon';

  const renderStructuredCard = () => (
    <Card
      className="h-full"
      title="Structured banners"
      subtitle="Heading + summary layout across soft and outline fills"
    >
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        {['primary', 'success', 'warning', 'danger', 'info', 'purple'].map((c) => {
          const softId = `softContent-${c}`;
          const outId = `outlineContent-${c}`;
          return (
            <div key={c} className="space-y-3">
              {!dismissed.has(softId) && (
                <Alert
                  variant="soft"
                  withIcon
                  color={c}
                  title="Soft notice"
                  onClose={() => dismiss(softId)}
                >
                  Contextual {c} status update ready for review.
                </Alert>
              )}
              {!dismissed.has(outId) && (
                <Alert
                  variant="outline"
                  withIcon
                  color={c}
                  title="Outline notice"
                  onClose={() => dismiss(outId)}
                >
                  Actionable {c} alert with crisp border weight.
                </Alert>
              )}
            </div>
          );
        })}
      </div>
    </Card>
  );

  const renderSolidCard = () => (
    <Card className="h-full" title="Solid fills" subtitle="High-emphasis status strips">
      <div className="space-y-2.5">
        {COLORS.slice(0, 6).map((c) => {
          const id = `solid-${c}`;
          if (dismissed.has(id)) return null;
          return (
            <Alert key={id} variant="solid" color={c} onClose={() => dismiss(id)}>
              Solid <span className="capitalize">{c}</span> notification
            </Alert>
          );
        })}
      </div>
    </Card>
  );

  const renderOutlineCard = () => (
    <Card className="h-full" title="Outline & icon accents" subtitle="Low-fill hairline alerts">
      <div className="space-y-2.5">
        {COLORS.slice(0, 6).map((c) => {
          const id = `outlineIcon-${c}`;
          if (dismissed.has(id)) return null;
          return (
            <Alert key={id} variant="outline" withIcon color={c} onClose={() => dismiss(id)}>
              Outline icon <span className="capitalize">{c}</span>
            </Alert>
          );
        })}
      </div>
    </Card>
  );

  const renderSoftCard = () => (
    <Card className="h-full" title="Soft tints" subtitle="Ambient inline feedback">
      <div className="space-y-2.5">
        {COLORS.slice(0, 6).map((c) => {
          const id = `softIcon-${c}`;
          if (dismissed.has(id)) return null;
          return (
            <Alert key={id} variant="soft" withIcon color={c} onClose={() => dismiss(id)}>
              Soft icon <span className="capitalize">{c}</span>
            </Alert>
          );
        })}
      </div>
    </Card>
  );

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Alerts
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            System notices, structured banners, and dismissible status dispatches
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Alerts' },
          ]}
        />
      </div>

      {/* Filter & Restore Strip */}
      <InnerCard variant="glass" padding="p-3" className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FILTER_TABS.map((tab) => (
            <button
              key={tab.key}
              type="button"
              onClick={() => setActiveFilter(tab.key)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                activeFilter === tab.key
                  ? 'bg-zinc-900 text-white dark:bg-white/15 dark:text-zinc-100'
                  : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">
            Dismissed: {dismissed.size}
          </span>
          {dismissed.size > 0 && (
            <Button
              size="xs"
              variant="outline"
              intent="neutral"
              rounded="full"
              leftIcon={<RotateCcw size={13} strokeWidth={1.5} />}
              onClick={restoreAll}
            >
              Restore all
            </Button>
          )}
        </div>
      </InnerCard>

      {/* Row 1: Severity Inspector + Structured or Selected Filtered Group */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Severity inspector"
          subtitle="Test surface variant, leading icon, and color pairing"
        >
          <div className="space-y-4">
            <Alert
              variant={previewVariant}
              withIcon={previewWithIcon}
              color={previewColor}
              title="Deployment check complete"
            >
              All regional health probes passed without latency spikes.
            </Alert>

            <div className="space-y-3 pt-1">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Surface mode</div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { key: 'solid', label: 'Solid' },
                    { key: 'outline', label: 'Outline' },
                    { key: 'soft', label: 'Soft' },
                    { key: 'softIcon', label: 'Soft + Icon' },
                    { key: 'outlineIcon', label: 'Outline + Icon' },
                  ].map((v) => (
                    <button
                      key={v.key}
                      type="button"
                      onClick={() => setPreviewMode(v.key)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                        previewMode === v.key
                          ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                          : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                      }`}
                    >
                      {v.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Severity token</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLORS.map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setPreviewColor(c)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                        previewColor === c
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
          </div>
        </Card>

        <div className="xl:col-span-7">
          {activeFilter === 'solid'
            ? renderSolidCard()
            : activeFilter === 'outline'
              ? renderOutlineCard()
              : activeFilter === 'soft'
                ? renderSoftCard()
                : renderStructuredCard()}
        </div>
      </div>

      {/* Row 2: Full 3-Column Strip when showing All styles */}
      {activeFilter === 'all' && (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 items-stretch">
          {renderSolidCard()}
          {renderOutlineCard()}
          {renderSoftCard()}
        </div>
      )}
    </div>
  );
};

export default AlertUi;
