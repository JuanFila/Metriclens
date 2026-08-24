import { useState } from "react";
import type { CsvDataSource } from "../types/dataSource";
import { parseCsvFile } from "../services/csv/csvParser";

export function useCsvImport() {
  const [isImporting, setIsImporting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function importFile(file: File): Promise<CsvDataSource | null> {
    setIsImporting(true);
    setError(null);

    try {
      const dataSource = await parseCsvFile(file);
      return dataSource;
    } catch (err) {
      const message =
        err && typeof err === "object" && "message" in err
          ? String((err as { message: unknown }).message)
          : "Erro inesperado ao importar o arquivo.";
      setError(message);
      return null;
    } finally {
      setIsImporting(false);
    }
  }

  return { importFile, isImporting, error, clearError: () => setError(null) };
}
