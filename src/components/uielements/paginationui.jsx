import { useState } from 'react';
import { Home } from 'lucide-react';
import Breadcrumb from '../ui/breadcrumbs';
import Card from '../ui/card';
import InnerCard from '../ui/innercard';
import Pagination from '../ui/pagination';

const total = 196;

const VARIANTS = ['basic', 'outline', 'soft', 'solid', 'pill', 'minimal', 'bordered', 'compact', 'segmented', 'icons'];
const COLORS = ['primary', 'secondary', 'success', 'danger', 'warning', 'info', 'purple', 'pink', 'teal', 'indigo'];
const PAGE_SIZES = [10, 25, 50];

const PaginationUi = () => {
  const [simPage, setSimPage] = useState(2);
  const [simPageSize, setSimPageSize] = useState(10);
  const [simVariant, setSimVariant] = useState('pill');
  const [simColor, setSimColor] = useState('primary');
  const [simSize, setSimSize] = useState('sm');
  const [showInfo, setShowInfo] = useState(true);
  const [showJump, setShowJump] = useState(true);
  const [showFirstLast, setShowFirstLast] = useState(false);

  const [pBasic, setPBasic] = useState(2);
  const [pOutline, setPOutline] = useState(3);
  const [pSoft, setPSoft] = useState(4);
  const [pSolid, setPSolid] = useState(2);
  const [pPill, setPPill] = useState(5);
  const [pSegmented, setPSegmented] = useState(4);
  const [pMinimal, setPMinimal] = useState(3);
  const [pIcons, setPIcons] = useState(6);
  const [pSizesSm, setPSizesSm] = useState(2);
  const [pSizesMd, setPSizesMd] = useState(3);
  const [pSizesLg, setPSizesLg] = useState(4);
  const [pColor, setPColor] = useState(3);

  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Pagination
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            Interactive data-footer simulator, surface treatments, and density controls
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'UI elements' },
            { label: 'Pagination' },
          ]}
        />
      </div>

      {/* Hero Data-Footer Simulator */}
      <Card
        variant="ambient"
        title="Data footer simulator"
        subtitle="Configure surface variant, color token, density, and footer helpers live"
      >
        <div className="space-y-5">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-start">
            <div className="lg:col-span-7 space-y-3">
              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Variant</div>
                <div className="flex flex-wrap gap-1.5">
                  {VARIANTS.map((v) => (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setSimVariant(v)}
                      className={`px-3 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                        simVariant === v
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
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Accent color</div>
                <div className="flex flex-wrap gap-1.5">
                  {COLORS.slice(0, 6).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => setSimColor(c)}
                      className={`px-2.5 py-1 rounded-full text-xs font-medium capitalize border transition-colors cursor-pointer ${
                        simColor === c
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

            <div className="lg:col-span-5 space-y-3">
              <div className="flex flex-wrap items-center gap-4">
                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Rows / page</div>
                  <div className="flex gap-1.5">
                    {PAGE_SIZES.map((sz) => (
                      <button
                        key={sz}
                        type="button"
                        onClick={() => {
                          setSimPageSize(sz);
                          setSimPage(1);
                        }}
                        className={`px-2.5 py-1 rounded-full text-xs font-mono border transition-colors cursor-pointer ${
                          simPageSize === sz
                            ? 'bg-zinc-900 text-white border-zinc-900 dark:bg-white/15 dark:text-zinc-100 dark:border-white/25'
                            : 'bg-zinc-100/80 text-zinc-600 border-zinc-950/10 dark:bg-white/5 dark:text-zinc-400 dark:border-white/10'
                        }`}
                      >
                        {sz}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Size</div>
                  <div className="flex gap-1.5">
                    {['sm', 'md', 'lg'].map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => setSimSize(s)}
                        className={`px-2.5 py-1 rounded-full text-xs font-mono uppercase border transition-colors cursor-pointer ${
                          simSize === s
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

              <div>
                <div className="text-xs font-medium text-zinc-500 dark:text-zinc-400 mb-2">Footer options</div>
                <div className="flex flex-wrap gap-1.5">
                  {[
                    { label: 'Record info', active: showInfo, toggle: () => setShowInfo((p) => !p) },
                    { label: 'Page jump', active: showJump, toggle: () => setShowJump((p) => !p) },
                    { label: 'First / Last', active: showFirstLast, toggle: () => setShowFirstLast((p) => !p) },
                  ].map((opt) => (
                    <button
                      key={opt.label}
                      type="button"
                      onClick={opt.toggle}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors cursor-pointer ${
                        opt.active
                          ? 'bg-primary/15 text-primary border-primary/30'
                          : 'text-zinc-500 border-zinc-950/10 dark:text-zinc-400 dark:border-white/10'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <InnerCard variant="glass" padding="p-4">
            <Pagination
              total={total}
              pageSize={simPageSize}
              page={simPage}
              onChange={setSimPage}
              variant={simVariant}
              color={simColor}
              size={simSize}
              showInfo={showInfo}
              showJump={showJump}
              showFirstLast={showFirstLast}
              fullWidth
            />
          </InnerCard>
        </div>
      </Card>

      {/* Two-Column Specimen Grid so bars fit cleanly without cramped wrapping */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <Card title="Basic & compact" subtitle="Default ghost spacing">
          <Pagination total={total} pageSize={10} page={pBasic} onChange={setPBasic} color="primary" />
        </Card>

        <Card title="Outline" subtitle="Crisp hairline border boxes">
          <Pagination total={total} pageSize={10} page={pOutline} onChange={setPOutline} variant="outline" color="primary" />
        </Card>

        <Card title="Soft" subtitle="Subtle tinted control tiles">
          <Pagination total={total} pageSize={10} page={pSoft} onChange={setPSoft} variant="soft" color="indigo" />
        </Card>

        <Card title="Solid" subtitle="High-emphasis active fill">
          <Pagination total={total} pageSize={10} page={pSolid} onChange={setPSolid} variant="solid" color="teal" />
        </Card>

        <Card title="Pill" subtitle="Full-radius buttons">
          <Pagination total={total} pageSize={10} page={pPill} onChange={setPPill} variant="pill" color="purple" />
        </Card>

        <Card title="Segmented" subtitle="Unified bordered track with edge arrows">
          <Pagination total={total} pageSize={10} page={pSegmented} onChange={setPSegmented} variant="segmented" color="primary" />
        </Card>

        <Card title="Minimal underline" subtitle="Editorial bottom border indicator">
          <Pagination total={total} pageSize={10} page={pMinimal} onChange={setPMinimal} variant="minimal" color="primary" />
        </Card>

        <Card title="Icon navigation" subtitle="First, previous, next, and last chevrons">
          <Pagination total={total} pageSize={10} page={pIcons} onChange={setPIcons} variant="icons" color="success" />
        </Card>
      </div>

      {/* Bottom Split: Size Progression + Color Tokens */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 items-stretch">
        <Card variant="subtle" title="Scale progression" subtitle="Small, medium, and large touch targets">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 w-8">sm</span>
              <Pagination total={80} pageSize={10} page={pSizesSm} onChange={setPSizesSm} variant="outline" size="sm" color="secondary" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 w-8">md</span>
              <Pagination total={80} pageSize={10} page={pSizesMd} onChange={setPSizesMd} variant="outline" size="md" color="secondary" />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-3">
              <span className="text-xs font-mono text-zinc-500 dark:text-zinc-400 w-8">lg</span>
              <Pagination total={80} pageSize={10} page={pSizesLg} onChange={setPSizesLg} variant="outline" size="lg" color="secondary" />
            </div>
          </div>
        </Card>

        <Card variant="subtle" title="Color tokens & edge buttons" subtitle="Semantic accents with First / Last edge controls">
          <div className="space-y-4">
            <Pagination total={total} pageSize={10} page={pColor} onChange={setPColor} variant="soft" color="pink" showEdges size="sm" />
            <Pagination total={total} pageSize={10} page={pColor} onChange={setPColor} variant="outline" color="warning" showFirstLast size="sm" />
            <Pagination total={total} pageSize={10} page={pColor} onChange={setPColor} variant="pill" color="danger" size="sm" />
          </div>
        </Card>
      </div>
    </div>
  );
};

export default PaginationUi;
