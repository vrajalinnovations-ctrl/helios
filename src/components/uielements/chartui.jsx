import { Home } from 'lucide-react';
import overviewData from '../mokdata/overviewData.json';
import Breadcrumb from '../ui/breadcrumbs';
import {
  AreaChartCard,
  BarChartCard,
  BubbleChartCard,
  ComposedChartCard,
  LineChartCard,
  PieChartCard,
} from '../ui/charts';

const { seriesByRange, planBreakdown, acquisitionData } = overviewData;
const monthlySeries = seriesByRange['12M'];

const revenueBreakdownSeries = monthlySeries.map((pt) => {
  const expansion = Math.round(pt.revenue * 0.24);
  const recurring = pt.revenue - expansion;
  return {
    label: pt.label,
    recurring,
    expansion,
    total: pt.revenue,
  };
});

const planPieData = planBreakdown.map((p, idx) => ({
  name: p.name,
  value: p.share,
  color: idx === 0 ? '#a855f7' : p.color,
}));

const acquisitionBubbleData = acquisitionData.map((ch, idx) => ({
  name: ch.channel,
  users: Math.round(ch.visits / 1000),
  engagement: Number(((ch.conversions / ch.visits) * 100).toFixed(1)),
  size: ch.conversions,
  color: ['#a855f7', '#3b82f6', '#10b981', '#f59e0b', '#ec4899'][idx % 5],
}));

const ChartUi = () => {
  return (
    <div className="w-full min-w-0 py-5 px-5 space-y-5">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div className="min-w-0">
          <h1 className="text-2xl sm:text-3xl leading-tight font-medium tracking-tight text-zinc-900 dark:text-zinc-100">
            Charts
          </h1>
          <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">
            SaaS revenue, plan mix, workspace growth, and acquisition visualizations
          </p>
        </div>
        <Breadcrumb
          items={[
            { label: 'Home', href: '/', icon: <Home size={14} strokeWidth={1.5} /> },
            { label: 'Components' },
            { label: 'Charts' },
          ]}
        />
      </div>

      {/* Hero Row: Monthly Revenue Composed + Plan Breakdown */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4 items-stretch">
        <div className="xl:col-span-8 min-w-0">
          <ComposedChartCard
            title="Annual run rate & MRR composition"
            value="$1.54M"
            percentage="+34.8%"
            data={revenueBreakdownSeries}
            xKey="label"
            barKey="recurring"
            secondaryBarKey="expansion"
            lineKey="total"
            barLabel="Base MRR"
            secondaryBarLabel="Expansion"
            lineLabel="Total MRR"
            icon={<span className="inline-block w-2 h-2 bg-purple-400 rounded-full" />}
            formatter={(v) => `$${Number(v).toLocaleString()}`}
            className="w-full h-full"
          />
        </div>
        <div className="xl:col-span-4 min-w-0">
          <PieChartCard
            title="Plan revenue share"
            value="4 tiers"
            percentage="Enterprise 48%"
            data={planPieData}
            innerRadius={46}
            outerRadius={68}
            icon={<span className="inline-block w-2 h-2 bg-primary rounded-full" />}
            formatter={(v) => `${v}%`}
            className="h-full"
          />
        </div>
      </div>

      {/* Row 2: 7 / 5 Asymmetric Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-7 min-w-0">
          <LineChartCard
            title="Monthly recurring revenue"
            value="$128,450"
            percentage="+14.2%"
            data={monthlySeries}
            xKey="label"
            dataKey="revenue"
            color="#10b981"
            icon={<span className="inline-block w-2 h-2 bg-emerald-500 rounded-full" />}
            formatter={(v) => `$${Number(v).toLocaleString()}`}
          />
        </div>
        <div className="lg:col-span-5 min-w-0">
          <BarChartCard
            title="Workspace signups"
            value="3,842"
            percentage="+9.8%"
            data={monthlySeries}
            xKey="label"
            dataKey="signups"
            color="var(--primary-color)"
            icon={<span className="inline-block w-2 h-2 bg-primary rounded-full" />}
            formatter={(v) => `${v} orgs`}
          />
        </div>
      </div>

      {/* Row 3: 5 / 7 Reversed Split */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 items-stretch">
        <div className="lg:col-span-5 min-w-0">
          <AreaChartCard
            title="API edge throughput"
            value="4,540 req/m"
            percentage="+18.4%"
            data={monthlySeries}
            xKey="label"
            dataKey="requests"
            color="#6366f1"
            icon={<span className="inline-block w-2 h-2 bg-indigo-500 rounded-full" />}
            formatter={(v) => `${Number(v).toLocaleString()} req`}
          />
        </div>
        <div className="lg:col-span-7 min-w-0">
          <BubbleChartCard
            title="Acquisition channel efficiency"
            data={acquisitionBubbleData}
            formatter={(v) => `${v}`}
          />
        </div>
      </div>
    </div>
  );
};

export default ChartUi;
