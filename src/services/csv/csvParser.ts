import Papa from "papaparse";
import type { CsvDataSource } from "../../types/dataSource";

export interface CsvParseError {
  message: string;
}

export function parseCsvFile(file: File): Promise<CsvDataSource> {
  return new Promise((resolve, reject) => {
    Papa.parse<Record<string, string>>(file, {
      header: true,
      skipEmptyLines: true,
      complete: (result) => {
        if (result.errors.length > 0) {
          reject({ message: "Não foi possível interpretar o arquivo CSV." });
          return;
        }

        const columns = result.meta.fields ?? [];
        if (columns.length === 0) {
          reject({ message: "O arquivo não possui colunas identificáveis." });
          return;
        }

        const rows = result.data.filter((row) =>
          Object.values(row).some((value) => value !== undefined && value !== "")
        );

        if (rows.length === 0) {
          reject({ message: "O arquivo não contém linhas de dados." });
          return;
        }

        resolve({
          type: "csv",
          fileName: file.name,
          columns,
          rows,
          importedAt: new Date().toISOString(),
        });
      },
      error: () => {
        reject({ message: "Erro ao ler o arquivo. Verifique o formato e tente novamente." });
      },
    });
  });
}
