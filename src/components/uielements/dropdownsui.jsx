import { useState } from 'react';
import { Copy, Download, Home, Link as LinkIcon, Pencil, Share2, Trash2 } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import DropDown from '../ui/dropdowns';
import InnerCard from '../ui/innercard';

const sampleItems = [
  { label: 'Edit entry', icon: <Pencil size={15} strokeWidth={1.5} />, shortcut: 'E' },
  { label: 'Duplicate', icon: <Copy size={15} strokeWidth={1.5} />, shortcut: '⌘D' },
  { type: 'divider' },
  { type: 'label', label: 'Export & share' },
  { label: 'Copy link', icon: <LinkIcon size={15} strokeWidth={1.5} /> },
  { label: 'Share access', icon: <Share2 size={15} strokeWidth={1.5} /> },
  { label: 'Download PDF', icon: <Download size={15} strokeWidth={1.5} /> },
  { type: 'divider' },
  { label: 'Delete', icon: <Trash2 size={15} strokeWidth={1.5} />, danger: true },
];

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];

const DropDownUi = () => {
  const [paletteVariant, setPaletteVariant] = useState('soft');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Dropdowns
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Command toolbars, directional placement stage, and compact icon menus
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Dropdowns' },
          ]}
        />
      </div>

      {/* Row 1: Action Toolbar & Placement + Geometry Inspector */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="elevated"
          className="xl:col-span-7 h-full"
          title="Toolbar & placement stage"
          subtitle="Primary split triggers paired with directional menu anchors"
        >
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 p-3.5 rounded-xl bg-zinc-50 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
              <div className="flex flex-wrap items-center gap-2">
                <DropDown label="Primary" variant="solid" items={sampleItems} />
                <DropDown label="Outline" variant="outline" color="secondary" items={sampleItems} />
                <DropDown label="Soft" variant="soft" color="info" items={sampleItems} />
                <DropDown label="Ghost" variant="ghost" color="secondary" items={sampleItems} />
              </div>

              <div className="flex items-center gap-1.5">
                <DropDown onlyIcon variant="iconGhost" color="primary" size="md" icon={<Pencil size={16} strokeWidth={1.5} />} items={sampleItems} placement="bottom-end" />
                <DropDown onlyIcon variant="iconGhost" color="teal" size="md" icon={<Download size={16} strokeWidth={1.5} />} items={sampleItems} placement="bottom-end" />
                <DropDown onlyIcon variant="iconGhost" color="danger" size="md" icon={<Trash2 size={16} strokeWidth={1.5} />} items={sampleItems} placement="bottom-end" />
              </div>
            </div>

            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Directional placements</div>
              <InnerCard variant="flat" padding="p-4">
                <div className="flex flex-wrap items-center justify-center gap-2.5">
                  <DropDown label="Bottom start" placement="bottom-start" variant="outline" color="primary" items={sampleItems} />
                  <DropDown label="Bottom end" placement="bottom-end" variant="outline" color="primary" items={sampleItems} />
                  <DropDown label="Top start" placement="top-start" variant="outline" color="indigo" items={sampleItems} />
                  <DropDown label="Top end" placement="top-end" variant="outline" color="indigo" items={sampleItems} />
                  <DropDown label="Right start" placement="right-start" variant="outline" color="purple" items={sampleItems} />
                  <DropDown label="Left start" placement="left-start" variant="outline" color="purple" items={sampleItems} />
                </div>
              </InnerCard>
            </div>
          </div>
        </Card>

        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Scale, radius, and motion"
          subtitle="Dimensions and open transitions for menu triggers"
        >
          <div className="space-y-3.5">
            <InnerCard variant="glass" padding="p-3.5" className="space-y-2.5">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Size progression</div>
              <div className="flex flex-wrap items-center gap-2">
                <DropDown label="XS" size="xs" variant="solid" items={sampleItems} />
                <DropDown label="Small" size="sm" variant="solid" items={sampleItems} />
                <DropDown label="Medium" size="md" variant="solid" items={sampleItems} />
                <DropDown label="Large" size="lg" variant="solid" items={sampleItems} />
              </div>
            </InnerCard>

            <InnerCard variant="glass" padding="p-3.5" className="space-y-2.5">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Corner radius</div>
              <div className="flex flex-wrap items-center gap-2">
                <DropDown label="Rounded LG" rounded="lg" variant="soft" color="teal" items={sampleItems} />
                <DropDown label="Pill full" rounded="full" variant="soft" color="teal" items={sampleItems} />
              </div>
            </InnerCard>

            <InnerCard variant="glass" padding="p-3.5" className="space-y-2.5">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Popover transitions</div>
              <div className="flex flex-wrap items-center gap-2">
                <DropDown label="Scale" transition="scale" color="primary" variant="solid" items={sampleItems} />
                <DropDown label="Fade" transition="fade" color="success" variant="solid" items={sampleItems} />
                <DropDown label="Slide" transition="slide" color="danger" variant="outline" items={sampleItems} />
              </div>
            </InnerCard>
          </div>
        </Card>
      </div>

      {/* Row 2: Compact Icon Triggers + Color Palette */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card variant="subtle" className="xl:col-span-5 h-full" title="Icon triggers by intent" subtitle="Borderless contextual action buttons for dense table rows">
          <div className="flex flex-wrap items-center gap-2.5">
            {[
              { color: 'primary', icon: <Pencil size={16} strokeWidth={1.5} /> },
              { color: 'secondary', icon: <Share2 size={16} strokeWidth={1.5} /> },
              { color: 'success', icon: <Download size={16} strokeWidth={1.5} /> },
              { color: 'danger', icon: <Trash2 size={16} strokeWidth={1.5} /> },
              { color: 'warning', icon: <LinkIcon size={16} strokeWidth={1.5} /> },
              { color: 'info', icon: <Copy size={16} strokeWidth={1.5} /> },
              { color: 'purple', icon: <Pencil size={16} strokeWidth={1.5} /> },
              { color: 'pink', icon: <Share2 size={16} strokeWidth={1.5} /> },
              { color: 'teal', icon: <Download size={16} strokeWidth={1.5} /> },
              { color: 'indigo', icon: <LinkIcon size={16} strokeWidth={1.5} /> },
            ].map((item) => (
              <DropDown
                key={item.color}
                onlyIcon
                variant="iconGhost"
                color={item.color}
                size="md"
                icon={item.icon}
                items={sampleItems}
                placement="bottom-start"
              />
            ))}
          </div>
        </Card>

        <Card
          className="xl:col-span-7 h-full"
          title="Color palette & surface modes"
          subtitle="Inspect all ten color tokens across soft, solid, outline, and ghost triggers"
          action={
            <div className="flex items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
              {['soft', 'solid', 'outline', 'ghost'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setPaletteVariant(v)}
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                    paletteVariant === v
                      ? 'bg-white text-zinc-900 shadow-xs dark:bg-white/15 dark:text-zinc-100'
                      : 'text-zinc-600 hover:text-zinc-900 dark:text-zinc-400 dark:hover:text-zinc-100'
                  }`}
                >
                  {v}
                </button>
              ))}
            </div>
          }
        >
          <div className="flex flex-wrap items-center gap-2.5">
            {COLORS.map((c) => (
              <DropDown
                key={c}
                label={c.charAt(0).toUpperCase() + c.slice(1)}
                variant={paletteVariant}
                color={c}
                items={sampleItems}
              />
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default DropDownUi;
