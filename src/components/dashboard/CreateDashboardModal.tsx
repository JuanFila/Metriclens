import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Button } from "../ui/Button";
import { FieldGroup, Input, Label, Textarea } from "../ui/Input";

interface CreateDashboardModalProps {
  onCreate: (name: string, description?: string) => void;
  onClose: () => void;
}

export function CreateDashboardModal({ onCreate, onClose }: CreateDashboardModalProps) {
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");

  function handleSubmit() {
    if (!name.trim()) return;
    onCreate(name.trim(), description.trim() || undefined);
  }

  return (
    <Modal
      title="Novo dashboard"
      onClose={onClose}
      width="420px"
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Cancelar
          </Button>
          <Button onClick={handleSubmit} disabled={!name.trim()}>
            Criar dashboard
          </Button>
        </>
      }
    >
      <FieldGroup>
        <Label htmlFor="dashboard-name">Nome</Label>
        <Input
          id="dashboard-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          placeholder="Ex: Dashboard de Vendas"
          autoFocus
        />
      </FieldGroup>
      <FieldGroup>
        <Label htmlFor="dashboard-description">Descrição (opcional)</Label>
        <Textarea
          id="dashboard-description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          placeholder="Sobre o que é este dashboard?"
        />
      </FieldGroup>
    </Modal>
  );
}
