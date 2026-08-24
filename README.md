# MetricLens

Dashboard de métricas pessoais configurável. Importe um CSV ou conecte uma API pública e monte seus próprios dashboards com widgets arrastáveis e redimensionáveis.

## Objetivo

A ideia por trás do MetricLens é simples: a maioria das ferramentas de dashboard te obriga a usar os gráficos e o layout que elas decidem. Aqui é o contrário — você escolhe o quê visualizar, como visualizar e onde cada widget fica na tela.

O projeto foi feito como peça de portfólio, então priorizei um código que dê pra explicar linha por linha numa entrevista técnica, em vez de tentar impressionar com abstrações desnecessárias.

## Funcionalidades

- Criação de múltiplos dashboards, cada um com seus próprios widgets, layout e fonte de dados
- Importação de CSV com preview de colunas e linhas antes de usar os dados
- Conexão com uma API pública (câmbio de moedas, via Frankfurter) como fonte alternativa
- 4 tipos de widget: KPI, gráfico de linha, gráfico de barras e gráfico de pizza
- Grid arrastável e redimensionável (react-grid-layout), responsiva até mobile
- Edição, duplicação e remoção de widgets, tudo com confirmação quando necessário
- Compartilhamento de dashboard via link somente leitura
- Persistência total em `localStorage`, sem backend
- Dashboard de demonstração já vem populado, pra não abrir a aplicação vazia

## Stack

- React + TypeScript + Vite
- React Router
- Recharts (gráficos)
- react-grid-layout (grid arrastável/redimensionável)
- PapaParse (parsing de CSV)
- Axios (chamadas HTTP)
- Styled Components (estilização)
- Lucide React (ícones)

## Arquitetura

O ponto central da arquitetura é que **os widgets nunca sabem de onde os dados vieram**. Seja CSV ou API, tudo passa por uma camada de adaptação antes de chegar num gráfico:

```
DataSource (CSV | API) → dataAdapters.ts → WidgetData → ChartContainer → gráfico específico
```

`WidgetData` é um formato padronizado (`labels`, `values`, `raw`) que qualquer componente de gráfico consegue consumir sem se importar com a origem. Isso significa que adicionar uma terceira fonte de dados no futuro (outra API, por exemplo) não exige tocar em nenhum componente visual — só criar mais um branch no adapter.

### Estrutura de pastas

```
src/
  components/
    ui/            Button, Input, Select, Modal, Card, Dropdown, IconButton
    layout/        Sidebar, Header
    feedback/      Toast, LoadingState, EmptyState, ConfirmDialog
    dashboard/     DashboardCard, DashboardGrid, CreateDashboardModal, DataSourceModal
    widget/        Widget, WidgetHeader, WidgetSettingsPanel, ChartContainer, charts/
  pages/
    Home/                 resumo e dashboards recentes
    DashboardList/        lista completa de dashboards
    DashboardEditor/      editor principal (a tela mais importante do projeto)
    SharedDashboard/      versão somente leitura via link
  layouts/         AppLayout (sidebar + área de conteúdo)
  hooks/           useDashboard, useCsvImport, useApiDataSource
  services/
    storage/       dashboardStorage.ts e shareStorage.ts (única porta de entrada pro localStorage)
    api/           publicApiService.ts
    csv/           csvParser.ts
  contexts/        DashboardsContext, ToastContext
  types/           Dashboard, Widget, DataSource
  utils/           dataAdapters.ts, formatters.ts, id.ts
  data/            mockDashboard.ts (dados de demonstração)
  routes/          AppRoutes.tsx
```

### Gerenciamento de estado

Nada de Redux — não há necessidade real disso aqui. `DashboardsContext` guarda a lista de dashboards e expõe as operações de CRUD, sincronizando tudo com o `localStorage` a cada mudança. O hook `useDashboard(id)` é uma camada fina sobre esse contexto, focada nas operações do dashboard que está aberto no editor (adicionar widget, mover, redimensionar, trocar fonte de dados).

### Persistência

Toda leitura e escrita no `localStorage` passa por `services/storage`. Nenhum componente ou hook chama `localStorage` diretamente — se um dia isso precisar virar uma API real, é essa camada que muda, e o resto da aplicação nem percebe.

### Compartilhamento

Sem backend, o "link de compartilhamento" funciona assim: ao clicar em Compartilhar, um snapshot somente leitura do dashboard é salvo em uma chave separada do `localStorage` (`metriclens:shared-dashboards`), associado a um ID curto. O link gerado (`/share/:shareId`) abre esse snapshot.

**Limitação importante:** como tudo vive no `localStorage`, o link só funciona no mesmo navegador em que foi criado — ele não pode ser aberto por outra pessoa em outro dispositivo. Uma implementação real de compartilhamento entre pessoas diferentes exigiria um backend para guardar esse snapshot em algum lugar acessível publicamente. A arquitetura já isola essa lógica em `shareStorage.ts`, então trocar `localStorage` por uma chamada de API no futuro não deveria exigir mudanças nas telas.

## Como executar

```bash
npm install
npm run dev
```

Acesse `http://localhost:5173`.

Para gerar o build de produção:

```bash
npm run build
npm run preview
```

## Decisões técnicas

- **Sem Redux/Zustand**: o estado da aplicação é pequeno o suficiente (uma lista de dashboards + o dashboard aberto no momento) para Context + hooks resolverem sem complicar.
- **react-grid-layout na v1.4.4**: a v2 do pacote mudou completamente a API (removeu `WidthProvider`, mudou o formato de `Layout`). Fixei a versão 1 porque é a API mais estável e documentada, e é a que a maioria dos projetos reais ainda usa.
- **API pública escolhida (Frankfurter)**: câmbio de moedas é um dado numérico simples, sem necessidade de autenticação, e serve bem pra demonstrar uma segunda fonte de dados sem inventar um domínio artificial.
- **CSV sem nomes de coluna fixos**: o parser não assume nenhum nome de coluna — ele lê o cabeçalho do arquivo e alimenta os selects de configuração de widget dinamicamente com o que for encontrado.

## Limitações conhecidas

- Compartilhamento funciona apenas no navegador onde o link foi gerado (ver seção acima).
- Sem autenticação ou múltiplos usuários — é uma aplicação de uso pessoal e local.
- A API pública usada tem escopo fixo (câmbio de moedas); trocar por outra API exigiria implementar um novo service, mas os widgets não precisariam mudar.
- O bundle de produção ainda não é dividido em chunks — para um projeto desse tamanho não valeu a pena a complexidade extra de lazy loading nas rotas.

## Próximos passos

- Lazy loading das páginas com `React.lazy` para reduzir o bundle inicial
- Drag and drop de arquivo CSV (hoje é só clique para selecionar)
- Suporte a mais tipos de widget (tabela, área, histograma)
- Testes automatizados para `dataAdapters.ts` e para a camada de storage
- Modo escuro
