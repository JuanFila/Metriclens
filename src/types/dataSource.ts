export type CsvRow = Record<string, string>;

export interface CsvDataSource {
  type: "csv";
  fileName: string;
  columns: string[];
  rows: CsvRow[];
  importedAt: string;
}

export interface ApiDataSource {
  type: "api";
  label: string;
  endpoint: string;
  columns: string[];
  rows: CsvRow[];
  fetchedAt: string;
}

export type DataSource = CsvDataSource | ApiDataSource;
