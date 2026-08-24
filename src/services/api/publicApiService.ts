import axios from "axios";
import type { ApiDataSource } from "../../types/dataSource";

const BASE_URL = "https://api.frankfurter.app";

interface FrankfurterResponse {
  amount: number;
  base: string;
  start_date: string;
  end_date: string;
  rates: Record<string, Record<string, number>>;
}

function startOfRangeDaysAgo(days: number): string {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return date.toISOString().split("T")[0];
}

export async function fetchExchangeRateHistory(
  base: string,
  target: string
): Promise<ApiDataSource> {
  const start = startOfRangeDaysAgo(30);
  const endpoint = `${BASE_URL}/${start}..?from=${base}&to=${target}`;

  const response = await axios.get<FrankfurterResponse>(endpoint);
  const rates = response.data.rates;

  const rows = Object.entries(rates)
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([date, values]) => ({
      date,
      rate: String(values[target] ?? ""),
      base,
      target,
    }));

  return {
    type: "api",
    label: `Cotação ${base}/${target} (30 dias)`,
    endpoint,
    columns: ["date", "rate", "base", "target"],
    rows,
    fetchedAt: new Date().toISOString(),
  };
}

export const AVAILABLE_CURRENCY_PAIRS = [
  { base: "USD", target: "BRL", label: "Dólar → Real" },
  { base: "EUR", target: "BRL", label: "Euro → Real" },
  { base: "USD", target: "EUR", label: "Dólar → Euro" },
  { base: "GBP", target: "BRL", label: "Libra → Real" },
];
