import { useRef, useState } from "react";
import { FileUp, Globe } from "lucide-react";
import styled from "styled-components";
import type { DataSource } from "../../types/dataSource";
import { useCsvImport } from "../../hooks/useCsvImport";
import { useApiDataSource } from "../../hooks/useApiDataSource";
import { AVAILABLE_CURRENCY_PAIRS } from "../../services/api/publicApiService";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { Select } from "../ui/Select";
import { FieldGroup, Label } from "../ui/Input";

interface DataSourceModalProps {
  onSelect: (dataSource: DataSource) => void;
  onClose: () => void;
}

const Tabs = styled.div`
  display: flex;
  gap: 6px;
  margin-bottom: 18px;
`;

const Tab = styled.button<{ $active: boolean }>`
  padding: 8px 14px;
  border-radius: ${({ theme }) => theme.radius.sm};
  font-size: 13px;
  font-weight: 600;
  background: ${({ theme, $active }) => ($active ? theme.colors.accentSoft : "transparent")};
  color: ${({ theme, $active }) => ($active ? theme.colors.accentText : theme.colors.textMuted)};
`;

const DropZone = styled.div`
  border: 1.5px dashed ${({ theme }) => theme.colors.borderStrong};
  border-radius: ${({ theme }) => theme.radius.md};
  padding: 32px 20px;
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 10px;
  text-align: center;
  cursor: pointer;
  color: ${({ theme }) => theme.colors.textMuted};

  &:hover {
    background: ${({ theme }) => theme.colors.surfaceMuted};
  }
`;

const ErrorText = styled.p`
  color: ${({ theme }) => theme.colors.danger};
  font-size: 13px;
  margin-top: 10px;
`;

const PreviewTable = styled.div`
  margin-top: 16px;
  border: 1px solid ${({ theme }) => theme.colors.border};
  border-radius: ${({ theme }) => theme.radius.sm};
  overflow: auto;
  max-height: 180px;
`;

const Table = styled.table`
  width: 100%;
  border-collapse: collapse;
  font-size: 12px;

  th, td {
    padding: 6px 10px;
    border-bottom: 1px solid ${({ theme }) => theme.colors.border};
    text-align: left;
    white-space: nowrap;
  }

  th {
    background: ${({ theme }) => theme.colors.surfaceMuted};
    font-weight: 600;
  }
`;

export function DataSourceModal({ onSelect, onClose }: DataSourceModalProps) {
  const [tab, setTab] = useState<"csv" | "api">("csv");
  const [pendingSource, setPendingSource] = useState<DataSource | null>(null);
  const [selectedPair, setSelectedPair] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const { importFile, isImporting, error: csvError, clearError: clearCsvError } = useCsvImport();
  const { fetchData, isFetching, error: apiError } = useApiDataSource();

  async function handleFile(file: File) {
    clearCsvError();
    const result = await importFile(file);
    if (result) setPendingSource(result);
  }

  async function handleFetchApi() {
    const pair = AVAILABLE_CURRENCY_PAIRS[selectedPair];
    const result = await fetchData(pair.base, pair.target);
    if (result) setPendingSource(result);
  }

  function handleConfirm() {
    if (pendingSource) onSelect(pendingSource);
  }

  return (
    <Modal
      title="Fonte de dados"
      onClose={onClose}
      width="480px"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleConfirm} disabled={!pendingSource}>
            Usar esses dados
          </Button>
        </>
      }
    >
      <Tabs>
        <Tab $active={tab === "csv"} onClick={() => setTab("csv")}>
          Importar CSV
        </Tab>
        <Tab $active={tab === "api"} onClick={() => setTab("api")}>
          API pública
        </Tab>
      </Tabs>

      {tab === "csv" && (
        <>
          <DropZone onClick={() => fileInputRef.current?.click()}>
            <FileUp size={22} />
            <span>{isImporting ? "Lendo arquivo..." : "Clique para selecionar um arquivo .csv"}</span>
          </DropZone>
          <input
            ref={fileInputRef}
            type="file"
            accept=".csv"
            hidden
            onChange={(event) => {
              const file = event.target.files?.[0];
              if (file) handleFile(file);
            }}
          />
          {csvError && <ErrorText>{csvError}</ErrorText>}
        </>
      )}

      {tab === "api" && (
        <>
          <FieldGroup>
            <Label htmlFor="currency-pair">Cotação de câmbio (Frankfurter API)</Label>
            <Select
              id="currency-pair"
              value={selectedPair}
              onChange={(event) => setSelectedPair(Number(event.target.value))}
            >
              {AVAILABLE_CURRENCY_PAIRS.map((pair, index) => (
                <option key={pair.label} value={index}>
                  {pair.label}
                </option>
              ))}
            </Select>
          </FieldGroup>
          <Button variant="secondary" onClick={handleFetchApi} disabled={isFetching}>
            <Globe size={15} />
            {isFetching ? "Buscando dados..." : "Buscar dados da API"}
          </Button>
          {apiError && <ErrorText>{apiError}</ErrorText>}
        </>
      )}

      {pendingSource && (
        <PreviewTable>
          <Table>
            <thead>
              <tr>
                {pendingSource.columns.map((column) => (
                  <th key={column}>{column}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {pendingSource.rows.slice(0, 5).map((row, index) => (
                <tr key={index}>
                  {pendingSource.columns.map((column) => (
                    <td key={column}>{row[column]}</td>
                  ))}
                </tr>
              ))}
            </tbody>
          </Table>
        </PreviewTable>
      )}
    </Modal>
  );
}
