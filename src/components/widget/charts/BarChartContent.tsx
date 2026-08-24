import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "styled-components";
import type { WidgetData } from "../../../types/widget";

export function BarChartContent({ data }: { data: WidgetData }) {
  const theme = useTheme();
  const chartData = data.labels.map((label, index) => ({
    label,
    value: data.values[index],
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <BarChart data={chartData} margin={{ top: 4, right: 12, left: -12, bottom: 0 }}>
        <CartesianGrid stroke={theme.colors.border} vertical={false} />
        <XAxis
          dataKey="label"
          tick={{ fontSize: 11, fill: theme.colors.textMuted }}
          axisLine={{ stroke: theme.colors.border }}
          tickLine={false}
        />
        <YAxis
          tick={{ fontSize: 11, fill: theme.colors.textMuted }}
          axisLine={false}
          tickLine={false}
        />
        <Tooltip
          contentStyle={{
            fontSize: 12,
            borderRadius: 8,
            border: `1px solid ${theme.colors.border}`,
          }}
        />
        <Bar dataKey="value" fill={theme.colors.accent} radius={[4, 4, 0, 0]} />
      </BarChart>
    </ResponsiveContainer>
  );
}
