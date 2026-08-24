import { useState } from "react";
import type { ApiDataSource } from "../types/dataSource";
import { fetchExchangeRateHistory } from "../services/api/publicApiService";

export function useApiDataSource() {
  const [isFetching, setIsFetching] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function fetchData(base: string, target: string): Promise<ApiDataSource | null> {
    setIsFetching(true);
    setError(null);

    try {
      return await fetchExchangeRateHistory(base, target);
    } catch {
      setError("Não foi possível conectar à API pública. Tente novamente em instantes.");
      return null;
    } finally {
      setIsFetching(false);
    }
  }

  return { fetchData, isFetching, error, clearError: () => setError(null) };
}
