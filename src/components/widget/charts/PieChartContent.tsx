import { Cell, Legend, Pie, PieChart, ResponsiveContainer, Tooltip } from "recharts";
import { useTheme } from "styled-components";
import type { WidgetData } from "../../../types/widget";

export function PieChartContent({ data }: { data: WidgetData }) {
  const theme = useTheme();
  const chartData = data.labels.map((label, index) => ({
    name: label,
    value: data.values[index],
  }));

  return (
    <ResponsiveContainer width="100%" height="100%">
      <PieChart>
        <Pie data={chartData} dataKey="value" nameKey="name" innerRadius="45%" outerRadius="75%">
          {chartData.map((_, index) => (
            <Cell key={index} fill={theme.colors.chart[index % theme.colors.chart.length]} />
          ))}
        </Pie>
        <Tooltip
          contentStyle={{
            fontSize: 12,
            borderRadius: 8,
            border: `1px solid ${theme.colors.border}`,
          }}
        />
        <Legend wrapperStyle={{ fontSize: 12 }} />
      </PieChart>
    </ResponsiveContainer>
  );
}
