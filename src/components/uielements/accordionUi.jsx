import { useState } from 'react';
import { Bell, CheckCircle2, Home, Info, Layers, Settings } from 'lucide-react';
import img1 from '../../assets/card-img/img-1.png';
import img2 from '../../assets/card-img/img-2.png';
import img3 from '../../assets/card-img/img-3.png';
import Accordion from '../ui/accordion';
import Badges from '../ui/badges';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const defaultItems = [
  { id: '1', title: 'What is a design system?', content: 'A collection of reusable components and guidelines ensuring visual consistency.' },
  { id: '2', title: 'Are components accessible?', content: 'Yes, keyboard navigation and ARIA attributes are included.' },
  { id: '3', title: 'How do themes work?', content: 'Components adapt automatically to light and dark theme preferences.' },
];

const iconItems = [
  { id: 'a', title: 'Notifications', subtitle: 'Real-time updates', icon: <Bell size={16} strokeWidth={1.5} />, content: 'Manage push notifications and email alerts.' },
  { id: 'b', title: 'Preferences', subtitle: 'Workspace customization', icon: <Settings size={16} strokeWidth={1.5} />, content: 'Customize appearance, layout, and shortcuts.' },
  { id: 'c', title: 'Account summary', subtitle: 'Overview & insights', icon: <Info size={16} strokeWidth={1.5} />, content: 'View key metrics and account health.' },
];

const badgeItems = [
  {
    id: 'x',
    title: 'Security checks',
    badge: <Badges size="xs" color="success" rounded="pill" variant="soft">Passed</Badges>,
    icon: <CheckCircle2 size={16} strokeWidth={1.5} className="text-emerald-600 dark:text-emerald-400" />,
    content: 'All automated security audits completed with zero findings.',
  },
  {
    id: 'y',
    title: 'Component releases',
    badge: <Badges size="xs" color="primary" rounded="pill" variant="soft">v3.0</Badges>,
    icon: <Layers size={16} strokeWidth={1.5} className="text-primary" />,
    content: 'Includes refreshed typography, improved spacing, and dark theme parity.',
  },
];

const mediaItems = [
  {
    id: 'm1',
    title: 'Portfolio dashboard',
    subtitle: 'Track allocation and growth',
    media: img1,
    content: 'Real-time performance charts and customizable asset watchlists.',
  },
  {
    id: 'm2',
    title: 'Analytics workspace',
    subtitle: 'Deep data breakdowns',
    media: img2,
    content: 'Compare metrics across periods and export summary reports.',
  },
  {
    id: 'm3',
    title: 'Security controls',
    subtitle: 'Protect your account',
    media: img3,
    content: 'Two-factor authentication, session logs, and role permissions.',
  },
];

const VARIANTS = ['default', 'bordered', 'shadow', 'flush', 'ghost', 'soft-color', 'left-accent', 'gradient'];
const COLORS = ['Primary', 'Indigo', 'Emerald', 'Rose', 'Amber', 'Cyan', 'Purple', 'Pink', 'Teal', 'Slate'];

const AccordionUi = () => {
  const [variant, setVariant] = useState('bordered');
  const [color, setColor] = useState('Primary');
  const [density, setDensity] = useState('md');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Accordions
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Interactive variant studio, rich header slots, and density comparisons
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Accordions' },
          ]}
        />
      </div>

      {/* Row 1: Studio + Media & Rich Header Slots */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Variant studio"
          subtitle="Preview surface treatment, accent color, and spacing density"
        >
          <div className="space-y-4">
            <div className="space-y-3">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Surface variant</div>
                <div className="flex flex-wrap gap-1.5">
                  {VARIANTS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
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

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Color token</div>
                  <div className="flex flex-wrap gap-1.5">
                    {COLORS.slice(0, 6).map((c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setColor(c)}
                        className={`px-2 py-0.5 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          color === c
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                        }`}
                      >
                        {c}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Density</div>
                  <div className="flex gap-1.5">
                    {[
                      { key: 'sm', label: 'Compact' },
                      { key: 'md', label: 'Default' },
                      { key: 'lg', label: 'Spacious' },
                    ].map((d) => (
                      <button
                        key={d.key}
                        type="button"
                        onClick={() => setDensity(d.key)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium border transition-colors cursor-pointer ${
                          density === d.key
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                        }`}
                      >
                        {d.label}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <InnerCard variant="glass" padding="p-4">
              <Accordion
                items={defaultItems}
                defaultOpenIds={['1']}
                variant={variant}
                color={color}
                density={density}
                rounded="xl"
              />
            </InnerCard>
          </div>
        </Card>

        <Card
          variant="elevated"
          className="xl:col-span-7 h-full"
          title="Media & rich header slots"
          subtitle="Leading thumbnails, subtitles, icons, and status badges"
        >
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">With icons & subtitles</div>
                <Accordion items={iconItems} defaultOpenIds={['a']} rounded="lg" variant="bordered" />
              </div>
              <div className="space-y-2">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">With status badges</div>
                <Accordion items={badgeItems} defaultOpenIds={['x']} rounded="lg" variant="shadow" />
              </div>
            </div>

            <div className="pt-4 border-t border-zinc-950/10 dark:border-white/10 space-y-2">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Media thumbnails</div>
              <Accordion items={mediaItems} defaultOpenIds={['m1']} rounded="lg" variant="bordered" />
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2: Single Open + Disabled Rows */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <Card className="h-full" title="Single open mode" subtitle="Only one panel expands at a time">
          <Accordion items={iconItems} defaultOpenIds={['a']} rounded="lg" variant="bordered" allowMultiple={false} color="Indigo" />
        </Card>

        <Card className="h-full" title="Disabled rows" subtitle="Prevent interaction on locked entries">
          <Accordion
            rounded="lg"
            variant="bordered"
            allowMultiple={false}
            color="Slate"
            items={[
              { id: 'd1', title: 'Enabled item', content: 'This item toggles normally.' },
              { id: 'd2', title: 'Disabled item', content: 'This content is disabled.', disabled: true },
              { id: 'd3', title: 'Secondary rule', content: 'Only one item stays open at a time.' },
            ]}
          />
        </Card>
      </div>

      {/* Accent Comparison Row */}
      <Card variant="subtle" title="Accent & gradient treatments" subtitle="Left-accent rails and soft-gradient headers across palette tokens">
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4">
          {['Emerald', 'Purple', 'Cyan', 'Rose'].map((c, idx) => (
            <Accordion
              key={c}
              items={[
                { id: `${c}-1`, title: `${c} header`, content: 'Balanced surface contrast for dark and light modes.' },
                { id: `${c}-2`, title: 'Details', content: 'Consistent padding and smooth disclosure height.' },
              ]}
              rounded="xl"
              variant={idx % 2 === 0 ? 'left-accent' : 'gradient'}
              color={c}
            />
          ))}
        </div>
      </Card>
    </div>
  );
};

export default AccordionUi;
