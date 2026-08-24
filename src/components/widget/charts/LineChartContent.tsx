import {
  CartesianGrid,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { useTheme } from "styled-components";
import type { WidgetData } from "../../../types/widget";

export function LineChartContent({ data }: { data: WidgetData }) {
  const theme = useTheme();
  const chartData = data.labels.map((label, index) => ({
    label,
    value: data.values[index],
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <LineChart data={chartData} margin={{ top: 4, right: 12, left: -12, bottom: 0 }}>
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
        <Line
          type="monotone"
          dataKey="value"
          stroke={theme.colors.accent}
          strokeWidth={2}
          dot={{ r: 3, fill: theme.colors.accent }}
        />
      </LineChart>
    </ResponsiveContainer>
  );
}
