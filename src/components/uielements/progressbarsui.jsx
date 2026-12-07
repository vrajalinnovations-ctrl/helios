import { useState } from 'react';
import { Home } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Progress from '../ui/progressbars';

const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];

const ProgressbarsUi = () => {
  const [val, setVal] = useState(64);
  const [buf] = useState(84);
  const [variant, setVariant] = useState('gradient');
  const [color, setColor] = useState('primary');
  const [rounded, setRounded] = useState('pill');

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Progress bars
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Linear meters, circular rings, buffer overlays, multi-segment tracks, and step checkpoints
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Progress bars' },
          ]}
        />
      </div>

      {/* Row 1: Balanced 5 / 7 Stretched Split */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          variant="ambient"
          className="xl:col-span-5 h-full"
          title="Interactive meter"
          subtitle="Adjust completion value, fill variant, and corner radius"
        >
          <div className="space-y-4">
            <InnerCard variant="glass" padding="p-4" className="space-y-3.5">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="text-xs font-medium text-zinc-600 dark:text-zinc-300">Workspace quota</div>
                  <div className="text-xs text-zinc-500 dark:text-zinc-400 mt-0.5">
                    {variant} · {color}
                  </div>
                </div>
                <Progress type="circular" value={val} color={color} size="md" showLabel />
              </div>

              <Progress
                value={val}
                color={color}
                variant={variant}
                rounded={rounded}
                size="lg"
                showLabel
                labelPosition="inside"
              />

              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400">
                  <span>Buffered stream</span>
                  <span className="font-mono tabular-nums">{val}% / {buf}%</span>
                </div>
                <Progress value={val} buffer={buf} color="warning" rounded={rounded} />
              </div>
            </InnerCard>

            <div className="space-y-3">
              <div>
                <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                  <span>Completion</span>
                  <div className="flex gap-1.5">
                    {[25, 45, 64, 90].map((preset) => (
                      <button
                        key={preset}
                        type="button"
                        onClick={() => setVal(preset)}
                        className={`px-2 py-0.5 rounded-full font-mono border cursor-pointer transition-colors ${
                          val === preset
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'border-zinc-950/10 text-zinc-500 dark:border-white/10 dark:text-zinc-400'
                        }`}
                      >
                        {preset}%
                      </button>
                    ))}
                  </div>
                </div>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={val}
                  onChange={(e) => setVal(Number(e.target.value))}
                  className="w-full accent-primary cursor-pointer"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Variant</div>
                  <div className="flex flex-wrap gap-1.5">
                    {['solid', 'soft', 'striped', 'gradient'].map((v) => (
                      <button
                        key={v}
                        type="button"
                        onClick={() => setVariant(v)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border cursor-pointer transition-colors ${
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
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Shape</div>
                  <div className="flex gap-1.5">
                    {['default', 'pill'].map((r) => (
                      <button
                        key={r}
                        type="button"
                        onClick={() => setRounded(r)}
                        className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border cursor-pointer transition-colors ${
                          rounded === r
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                        }`}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-1.5">Color</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLORS.slice(0, 6).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setColor(c)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border cursor-pointer transition-colors ${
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
            </div>
          </div>
        </Card>

        <Card
          variant="elevated"
          className="xl:col-span-7 h-full"
          title="Fill treatments, circular rings & scale"
          subtitle="Soft, striped, gradient, circular rings, and track sizes"
        >
          <div className="space-y-5">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                    <span>Soft</span>
                    <span className="font-mono">65%</span>
                  </div>
                  <Progress value={65} color="indigo" variant="soft" rounded="pill" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                    <span>Striped animated</span>
                    <span className="font-mono">54%</span>
                  </div>
                  <Progress value={54} color="teal" variant="striped" rounded="pill" />
                </div>
                <div>
                  <div className="flex items-center justify-between text-xs text-zinc-500 dark:text-zinc-400 mb-1">
                    <span>Gradient</span>
                    <span className="font-mono">78%</span>
                  </div>
                  <Progress value={78} color="purple" variant="gradient" rounded="pill" />
                </div>
              </div>

              <InnerCard variant="flat" padding="p-4" className="flex flex-col justify-between gap-3">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Circular rings</div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <Progress type="circular" value={42} size="sm" color="primary" showLabel />
                  <Progress type="circular" value={68} size="md" color="success" showLabel />
                  <Progress type="circular" value={86} size="lg" color="purple" showLabel />
                </div>
              </InnerCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-zinc-950/10 dark:border-white/10">
              <div className="space-y-2.5">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Height scale (sm / md / lg)</div>
                <Progress value={55} size="sm" color="info" rounded="pill" />
                <Progress value={55} size="md" color="info" rounded="pill" />
                <Progress value={55} size="lg" color="info" rounded="pill" />
              </div>

              <div className="space-y-2.5">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Labels & indeterminate</div>
                <div className="grid grid-cols-2 gap-3">
                  <Progress value={72} color="danger" showLabel label="72%" rounded="pill" />
                  <Progress value={33} color="teal" showLabel rounded="pill" label="33%" />
                </div>
                <Progress indeterminate color="primary" rounded="pill" />
              </div>
            </div>
          </div>
        </Card>
      </div>

      {/* Row 2: Tier Milestones + Semantic Token Tracks */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <Card
          className="xl:col-span-5 h-full"
          title="Tier progress & checkpoints"
          subtitle="Milestones, stacked segments, and multi-step indicators"
        >
          <div className="space-y-4">
            <InnerCard variant="flat" padding="p-3.5" className="space-y-2">
              <Progress value={25} color="success" rounded="pill" />
              <div className="flex items-center justify-between gap-3 text-xs text-zinc-600 dark:text-zinc-300">
                <span className="font-mono tabular-nums">Lv. 0</span>
                <span className="text-zinc-500 dark:text-zinc-400 text-center">Add 1,000 in deposits to unlock next tier</span>
                <span className="font-mono tabular-nums">Lv. 1</span>
              </div>
            </InnerCard>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <InnerCard variant="flat" padding="p-3.5" className="space-y-2.5">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Stacked segments</div>
                <Progress
                  segments={[
                    { value: 30, color: 'primary' },
                    { value: 20, color: 'warning' },
                    { value: 50, color: 'success' },
                  ]}
                  rounded="pill"
                />
                <Progress
                  segments={[
                    { value: 15, color: 'danger' },
                    { value: 35, color: 'info' },
                    { value: 50, color: 'purple' },
                  ]}
                />
              </InnerCard>

              <InnerCard variant="flat" padding="p-3.5" className="space-y-2.5">
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400">Step checkpoints</div>
                <Progress steps={5} currentStep={2} color="indigo" showLabel />
                <Progress steps={6} currentStep={4} color="success" showLabel />
              </InnerCard>
            </div>
          </div>
        </Card>

        <Card variant="subtle" className="xl:col-span-7 h-full" title="Semantic token tracks" subtitle="All ten color tokens at 60% completion">
          <div className="grid grid-cols-2 sm:grid-cols-5 gap-3">
            {COLORS.map((c) => (
              <InnerCard key={c} variant="flat" padding="p-3" className="space-y-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="capitalize font-medium text-zinc-700 dark:text-zinc-200">{c}</span>
                  <span className="font-mono text-zinc-500 dark:text-zinc-400">60%</span>
                </div>
                <Progress value={60} color={c} rounded="pill" />
              </InnerCard>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
};

export default ProgressbarsUi;
