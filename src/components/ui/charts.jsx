import React from "react";
import { useTheme } from "../context/themecontext";
import Card from "./card";
import { ArrowUpRight, ArrowDownRight } from "lucide-react";
import {
  ResponsiveContainer,
  AreaChart,
  Area,
  LineChart as RechartsLineChart,
  Line,
  BarChart as RechartsBarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  ZAxis,
  Tooltip,
  ScatterChart,
  Scatter,
  ComposedChart,
  Legend,
  CartesianGrid,
} from "recharts";

const CustomTooltip = ({ active, payload, label, formatter }) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  if (active && payload && payload.length) {
    return (
      <div
        className={`rounded-lg border px-3 py-2 text-xs ${
          isDark
            ? "bg-zinc-800 border-white/10 text-zinc-100"
            : "bg-white border-zinc-950/10 text-zinc-900 shadow-lg"
        }`}
      >
        {label && <p className="mb-1 text-zinc-500 dark:text-zinc-400 font-mono tabular-nums">{label}</p>}
        {payload.map((pld, index) => (
          <div key={index} className="flex items-center gap-2">
            <span
              className="w-2 h-2 rounded-full shrink-0"
              style={{ backgroundColor: pld.color || "var(--primary-color)" }}
            />
            <span className="text-zinc-600 dark:text-zinc-300">
              {pld.name}:{" "}
              <span className="font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100">
                {formatter ? formatter(pld.value) : pld.value}
              </span>
            </span>
          </div>
        ))}
      </div>
    );
  }
  return null;
};

const ChartHeader = ({ title, value, percentage, icon, neutralBadge = false }) => {
  const isPositive = percentage && !percentage.startsWith("-");

  return (
    <div className="flex flex-wrap justify-between items-start gap-2 mb-4">
      <div>
        <span className="text-xs font-medium text-zinc-500 dark:text-zinc-400 flex items-center gap-2">
          {icon} {title}
        </span>
        {value && (
          <h3 className="text-2xl font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100 mt-1">
            {value}
          </h3>
        )}
      </div>

      {percentage && (
        neutralBadge ? (
          <span className="text-xs font-mono font-medium tabular-nums text-zinc-600 dark:text-zinc-300 bg-zinc-100 dark:bg-zinc-800 px-2 py-1 rounded-md border border-zinc-950/10 dark:border-white/10">
            {percentage}
          </span>
        ) : (
          <span
            className={`text-xs font-mono font-medium tabular-nums px-2 py-1 rounded-md inline-flex items-center gap-1 ${
              isPositive
                ? "text-emerald-700 bg-emerald-500/10 dark:text-emerald-400 dark:bg-emerald-400/10"
                : "text-red-600 bg-red-500/10 dark:text-red-400 dark:bg-red-400/10"
            }`}
          >
            {isPositive ? <ArrowUpRight size={14} strokeWidth={1.5} /> : <ArrowDownRight size={14} strokeWidth={1.5} />}
            {percentage}
          </span>
        )
      )}
    </div>
  );
};

export const BarChartCard = ({
  title,
  value,
  percentage,
  data,
  xKey = "name",
  dataKey,
  color = "var(--primary-color)",
  icon,
  className = "",
  formatter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} value={value} percentage={percentage} icon={icon} />
      <div dir="ltr" className="w-full min-w-0 h-48 sm:h-56 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
          <RechartsBarChart data={data} margin={{ top: 10, right: 8, left: 0, bottom: 0 }}>
            <CartesianGrid
              vertical={false}
              stroke={isDark ? "rgba(244, 244, 245, 0.08)" : "rgba(24, 24, 27, 0.08)"}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey={xKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip
              content={<CustomTooltip formatter={formatter} />}
              cursor={{ fill: isDark ? "rgba(255,255,255,0.04)" : "rgba(0,0,0,0.03)" }}
            />
            <Bar dataKey={dataKey} fill={color} radius={[4, 4, 0, 0]} />
          </RechartsBarChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export const LineChartCard = ({
  title,
  value,
  percentage,
  data,
  xKey = "name",
  dataKey,
  color = "var(--primary-color)",
  icon,
  className = "",
  formatter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} value={value} percentage={percentage} icon={icon} />
      <div dir="ltr" className="w-full min-w-0 h-48 sm:h-56 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
          <RechartsLineChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid
              vertical={false}
              stroke={isDark ? "rgba(244, 244, 245, 0.08)" : "rgba(24, 24, 27, 0.08)"}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey={xKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip formatter={formatter} />} />
            <Line
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={1.75}
              dot={false}
              activeDot={{ r: 4, strokeWidth: 0, fill: color }}
            />
          </RechartsLineChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export const PieChartCard = ({
  title,
  value,
  percentage,
  data = [],
  innerRadius = 42,
  outerRadius = 62,
  icon,
  className = "",
  formatter,
}) => {
  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} value={value} percentage={percentage} icon={icon} neutralBadge />
      <div dir="ltr" className="w-full min-w-0 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="w-full sm:w-1/2 h-44 sm:h-48 shrink-0 min-w-0 overflow-hidden">
          <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
            <RechartsPieChart>
              <Tooltip content={<CustomTooltip formatter={formatter} />} />
              <Pie
                data={data}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                innerRadius={innerRadius}
                outerRadius={outerRadius}
                paddingAngle={3}
                labelLine={false}
              >
                {data.map((entry, index) => (
                  <Cell key={index} fill={entry.color} />
                ))}
              </Pie>
            </RechartsPieChart>
          </ResponsiveContainer>
        </div>

        <div className="w-full sm:w-1/2 flex flex-col justify-center gap-2 text-xs">
          {data.map((item, idx) => (
            <div key={idx} className="flex items-center justify-between gap-2 min-w-0">
              <div className="flex items-center gap-2 min-w-0 truncate">
                <span className="w-2.5 h-2.5 rounded-full shrink-0" style={{ backgroundColor: item.color }} />
                <span className="text-zinc-600 dark:text-zinc-300 truncate">{item.name}</span>
              </div>
              <span className="font-medium font-mono tabular-nums text-zinc-900 dark:text-zinc-100 shrink-0">
                {formatter ? formatter(item.value) : `${item.value}%`}
              </span>
            </div>
          ))}
        </div>
      </div>
    </Card>
  );
};

export const BubbleChartCard = ({
  title,
  data,
  xKey = "users",
  yKey = "engagement",
  sizeKey = "size",
  colorKey = "color",
  className = "",
  formatter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} />
      <div dir="ltr" className="w-full min-w-0 h-48 sm:h-56 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
          <ScatterChart margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
            <CartesianGrid
              strokeDasharray="3 3"
              stroke={isDark ? "rgba(244, 244, 245, 0.08)" : "rgba(24, 24, 27, 0.08)"}
            />
            <XAxis
              dataKey={xKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              dataKey={yKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <ZAxis dataKey={sizeKey} range={[40, 400]} />
            <Tooltip content={<CustomTooltip formatter={formatter} />} cursor={{ strokeDasharray: "3 3" }} />
            <Scatter data={data} fill="var(--primary-color)">
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry[colorKey] || "var(--primary-color)"} />
              ))}
            </Scatter>
          </ScatterChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export const AreaChartCard = ({
  title,
  value,
  percentage,
  data,
  xKey = "name",
  dataKey,
  color = "var(--primary-color)",
  icon,
  className = "",
  formatter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} value={value} percentage={percentage} icon={icon} />
      <div dir="ltr" className="w-full min-w-0 h-48 sm:h-56 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
          <AreaChart data={data} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
            <defs>
              <linearGradient id={`areaGrad-${title.replace(/\s+/g, "")}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor={color} stopOpacity={0.18} />
                <stop offset="100%" stopColor={color} stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke={isDark ? "rgba(244, 244, 245, 0.08)" : "rgba(24, 24, 27, 0.08)"}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey={xKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip formatter={formatter} />} />
            <Area
              type="monotone"
              dataKey={dataKey}
              stroke={color}
              strokeWidth={1.75}
              fillOpacity={1}
              fill={`url(#areaGrad-${title.replace(/\s+/g, "")})`}
              activeDot={{ r: 4, strokeWidth: 0, fill: color }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};

export const ComposedChartCard = ({
  title,
  value,
  percentage,
  data,
  xKey = "month",
  barKey = "inflow",
  secondaryBarKey = "outflow",
  lineKey = "net",
  barLabel = "Recurring",
  secondaryBarLabel = "Expansion",
  lineLabel = "Target",
  icon,
  className = "",
  formatter,
}) => {
  const { theme } = useTheme();
  const isDark = theme === "dark";

  return (
    <Card padding="p-5" className={`w-full min-w-0 flex flex-col justify-between ${className}`}>
      <ChartHeader title={title} value={value} percentage={percentage} icon={icon} />
      <div dir="ltr" className="w-full min-w-0 h-56 sm:h-64 overflow-hidden">
        <ResponsiveContainer width="100%" height="100%" minWidth={0} debounce={50}>
          <ComposedChart data={data} margin={{ top: 10, right: 8, left: -12, bottom: 0 }}>
            <defs>
              <linearGradient id="composedNetArea" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#c084fc" stopOpacity={0.28} />
                <stop offset="100%" stopColor="#c084fc" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid
              vertical={false}
              stroke={isDark ? "rgba(244, 244, 245, 0.08)" : "rgba(24, 24, 27, 0.08)"}
              strokeDasharray="3 3"
            />
            <XAxis
              dataKey={xKey}
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <YAxis
              stroke={isDark ? "#a1a1aa" : "#71717a"}
              fontSize={11}
              tickLine={false}
              axisLine={false}
            />
            <Tooltip content={<CustomTooltip formatter={formatter} />} />
            <Legend
              iconType="circle"
              iconSize={8}
              wrapperStyle={{ fontSize: "12px", paddingTop: "8px" }}
            />
            <Bar
              name={barLabel}
              dataKey={barKey}
              fill="#a855f7"
              fillOpacity={0.8}
              radius={[4, 4, 0, 0]}
              barSize={14}
            />
            <Bar
              name={secondaryBarLabel}
              dataKey={secondaryBarKey}
              fill={isDark ? "#52525b" : "#cbd5e1"}
              radius={[4, 4, 0, 0]}
              barSize={14}
            />
            <Area
              name={lineLabel}
              type="monotone"
              dataKey={lineKey}
              stroke="#e879f9"
              strokeWidth={2}
              fill="url(#composedNetArea)"
              activeDot={{ r: 4, strokeWidth: 0, fill: "#e879f9" }}
            />
          </ComposedChart>
        </ResponsiveContainer>
      </div>
    </Card>
  );
};
