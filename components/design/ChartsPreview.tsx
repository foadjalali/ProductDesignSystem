'use client';

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  XAxis,
} from 'recharts';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from '@/components/ui/chart';

const trend = [
  { month: 'Jan', revenue: 186, orders: 80 },
  { month: 'Feb', revenue: 305, orders: 120 },
  { month: 'Mar', revenue: 237, orders: 98 },
  { month: 'Apr', revenue: 373, orders: 160 },
  { month: 'May', revenue: 309, orders: 140 },
  { month: 'Jun', revenue: 414, orders: 190 },
];
const sources = [
  { name: 'Organic', value: 46, fill: '#7893ff' },
  { name: 'Paid', value: 31, fill: '#38bdf8' },
  { name: 'Partner', value: 23, fill: '#8b5cf6' },
];
const config = {
  revenue: { label: 'Revenue', color: '#7893ff' },
  orders: { label: 'Orders', color: '#38bdf8' },
} satisfies ChartConfig;

export default function ChartsPreview() {
  return (
    <div className="ui-chart-showcase">
      <article>
        <header>
          <b>Line chart</b>
          <small>Trend over time</small>
        </header>
        <ChartContainer config={config}>
          <LineChart data={trend} margin={{ left: 8, right: 8 }}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Line
              dataKey="revenue"
              type="monotone"
              stroke="var(--color-revenue)"
              strokeWidth={2}
              dot={false}
            />
          </LineChart>
        </ChartContainer>
      </article>
      <article>
        <header>
          <b>Bar chart</b>
          <small>Category comparison</small>
        </header>
        <ChartContainer config={config}>
          <BarChart data={trend}>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Bar dataKey="orders" fill="var(--color-orders)" radius={[4, 4, 0, 0]} />
          </BarChart>
        </ChartContainer>
      </article>
      <article>
        <header>
          <b>Area chart</b>
          <small>Volume and range</small>
        </header>
        <ChartContainer config={config}>
          <AreaChart data={trend}>
            <defs>
              <linearGradient id="revenueFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor="#7893ff" stopOpacity={0.45} />
                <stop offset="95%" stopColor="#7893ff" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid vertical={false} />
            <XAxis dataKey="month" tickLine={false} axisLine={false} />
            <ChartTooltip content={<ChartTooltipContent />} />
            <Area
              dataKey="revenue"
              type="monotone"
              stroke="#7893ff"
              fill="url(#revenueFill)"
              strokeWidth={2}
            />
          </AreaChart>
        </ChartContainer>
      </article>
      <article>
        <header>
          <b>Donut chart</b>
          <small>Part-to-whole</small>
        </header>
        <ChartContainer config={{}}>
          <PieChart>
            <ChartTooltip content={<ChartTooltipContent hideLabel />} />
            <Pie
              data={sources}
              dataKey="value"
              nameKey="name"
              innerRadius={42}
              outerRadius={65}
              paddingAngle={3}
            >
              {sources.map((item) => (
                <Cell key={item.name} fill={item.fill} />
              ))}
            </Pie>
          </PieChart>
        </ChartContainer>
      </article>
    </div>
  );
}
