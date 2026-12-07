import { useState } from 'react';
import { Home, Shield, User } from 'lucide-react';
import img1 from '../../assets/user/avatar-1.jpg';
import img2 from '../../assets/user/avatar-2.jpg';
import img3 from '../../assets/user/avatar-3.jpg';
import img4 from '../../assets/user/avatar-4.jpg';
import img5 from '../../assets/user/avatar-5.jpg';
import img6 from '../../assets/user/avatar-6.jpg';
import Avatar from '../ui/avatars';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';

const COLORS = ['primary', 'indigo', 'emerald', 'rose', 'amber', 'cyan', 'purple', 'pink', 'teal', 'slate'];
const SIZES = ['xs', 'sm', 'md', 'lg', 'xl', '2xl'];

const MEMBERS = [
  { name: 'Claire', role: 'Designer', props: { src: img1, bordered: true, color: 'primary' } },
  { name: 'Alex', role: 'Developer', props: { type: 'icon', variant: 'soft', color: 'emerald', ring: 'solid', status: 'online' } },
  { name: 'Rachel', role: 'Product Manager', props: { type: 'letter', name: 'Rachel', variant: 'outline', color: 'rose', ring: 'gradient' } },
  { name: 'Jordan', role: 'QA Engineer', props: { src: img2, rounded: 'md', status: 'busy' } },
  { name: 'Tyler', role: 'Support', props: { type: 'icon', color: 'indigo', ring: 'gradient', elevated: true } },
  { name: 'Victor', role: 'Operations', props: { type: 'letter', name: 'Victor', bordered: true, color: 'purple', status: 'idle' } },
];

const AvatarUi = () => {
  const [fallbackVariant, setFallbackVariant] = useState('solid');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Avatars
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Identity stacks, presence indicators, and monogram fallbacks
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Avatars' },
          ]}
        />
      </div>

      {/* Hero Row: Left Presence & Stacks | Right Team Roster */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-4 h-full"
          title="Groups & presence"
          subtitle="Stacked collaborator clusters and live status dots"
        >
          <div className="space-y-6">
            <InnerCard variant="glass" padding="p-4" className="space-y-4">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Overlapping clusters</div>
              <Avatar.Group max={4}>
                <Avatar src={img1} alt="Member 1" />
                <Avatar src={img2} alt="Member 2" />
                <Avatar src={img3} alt="Member 3" />
                <Avatar type="icon" variant="soft" color="primary" icon={<User size={16} strokeWidth={1.5} />} />
                <Avatar type="letter" name="Cole" variant="outline" color="rose" />
                <Avatar type="letter" name="Maya" variant="soft" color="emerald" />
              </Avatar.Group>

              <Avatar.Group max={5} size="lg">
                <Avatar src={img2} alt="Member 2" />
                <Avatar src={img3} alt="Member 3" />
                <Avatar src={img1} alt="Member 1" />
                <Avatar type="icon" color="indigo" />
                <Avatar type="letter" name="Elena" />
                <Avatar type="letter" name="Zoe" variant="outline" color="purple" />
              </Avatar.Group>
            </InnerCard>

            <div className="space-y-2.5">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Status indicators</div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { status: 'online', name: 'A', color: 'emerald', label: 'Online' },
                  { status: 'idle', name: 'B', color: 'rose', label: 'Idle' },
                  { status: 'busy', name: 'C', color: 'amber', label: 'Busy' },
                  { status: 'offline', name: 'D', color: 'cyan', label: 'Offline' },
                ].map((s) => (
                  <InnerCard key={s.status} variant="flat" padding="p-3" className="flex items-center gap-3">
                    <Avatar variant="solid" color={s.color} size="sm" name={s.name} status={s.status} />
                    <span className="text-xs font-medium text-zinc-700 dark:text-zinc-200">{s.label}</span>
                  </InnerCard>
                ))}
              </div>
            </div>
          </div>
        </Card>

        <Card
          variant="elevated"
          className="xl:col-span-8 h-full"
          title="Workspace directory"
          subtitle="Photo, icon, and letter avatars paired with rings and borders"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {MEMBERS.map((m) => (
              <InnerCard key={m.name} variant="flat" padding="p-4" className="flex items-center gap-3.5">
                <Avatar size="lg" {...m.props} />
                <div className="min-w-0">
                  <div className="text-sm font-medium text-zinc-900 dark:text-zinc-100 truncate">{m.name}</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 truncate">{m.role}</div>
                </div>
              </InnerCard>
            ))}
          </div>

          <div className="mt-6 pt-5 border-t border-zinc-950/10 dark:border-white/10">
            <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Size progression (xs → 2xl)</div>
            <div className="flex flex-wrap items-end gap-4">
              {SIZES.map((s) => (
                <div key={s} className="flex flex-col items-center gap-1.5">
                  <Avatar src={img1} size={s} alt={s} />
                  <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </Card>
      </div>

      {/* Bottom Split: Surface Modifiers + Interactive Fallback System */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <Card className="h-full" title="Shapes, rings, and elevation" subtitle="Radius styles, accent borders, and floating rings">
          <div className="space-y-5">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Radius options</div>
              <div className="flex flex-wrap items-center gap-4">
                <Avatar src={img1} alt="Circle" rounded="full" />
                <Avatar src={img2} alt="XL" rounded="xl" />
                <Avatar src={img3} alt="Large" rounded="lg" />
                <Avatar src={img4} alt="Medium" rounded="md" />
                <Avatar src={img5} alt="Small" rounded="sm" />
                <Avatar src={img6} alt="Square" rounded="none" />
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3 border-t border-zinc-950/10 dark:border-white/10">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Bordered</div>
                <div className="flex flex-wrap items-center gap-3">
                  <Avatar src={img1} alt="User 1" bordered color="primary" />
                  <Avatar src={img2} alt="User 2" bordered color="emerald" />
                  <Avatar src={img3} alt="User 3" bordered color="rose" />
                </div>
              </div>
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Ring & elevated</div>
                <div className="flex flex-wrap items-center gap-3">
                  <Avatar src={img4} alt="Claire" ring="solid" color="rose" />
                  <Avatar src={img2} alt="Nathan" ring="solid" color="indigo" />
                  <Avatar type="letter" name="Dan" color="amber" elevated />
                </div>
              </div>
            </div>
          </div>
        </Card>

        <Card
          className="h-full"
          title="Icon & monogram fallbacks"
          subtitle="Switch token surface between solid, outline, and soft"
          action={
            <div className="flex items-center gap-1 p-1 rounded-full bg-zinc-100 dark:bg-white/5 border border-zinc-950/10 dark:border-white/10">
              {['solid', 'outline', 'soft'].map((v) => (
                <button
                  key={v}
                  type="button"
                  onClick={() => setFallbackVariant(v)}
                  className={`px-3 py-1 rounded-full text-xs font-medium capitalize transition-colors cursor-pointer ${
                    fallbackVariant === v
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
          <div className="space-y-5">
            <div>
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Icon fallbacks</div>
              <div className="flex flex-wrap items-center gap-3">
                {COLORS.map((c, idx) => (
                  <Avatar
                    key={`ic-${c}`}
                    variant={fallbackVariant}
                    color={c}
                    icon={idx % 2 === 0 ? <User size={16} strokeWidth={1.5} /> : <Shield size={16} strokeWidth={1.5} />}
                  />
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-zinc-950/10 dark:border-white/10">
              <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-3">Letter monograms</div>
              <div className="flex flex-wrap items-center gap-3">
                {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'].map((l, i) => (
                  <Avatar
                    key={`ltr-${l}`}
                    variant={fallbackVariant}
                    color={COLORS[i % COLORS.length]}
                    name={l}
                  />
                ))}
              </div>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
};

export default AvatarUi;
