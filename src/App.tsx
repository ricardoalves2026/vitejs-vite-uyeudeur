// @ts-nocheck
import { useState, useMemo } from 'react';

const G = {
  bg: '#f0f2f8',
  card: '#ffffff',
  cardHover: '#f5f7fc',
  border: '#d0d6e8',
  purple: '#1e2160',
  pink: '#2a3080',
  grad: 'linear-gradient(135deg,#1e2160,#3a4abf)',
  text: '#1e2160',
  muted: '#4a5480',
  faint: '#8a94c0',
  green: '#0e7a5e',
  yellow: '#b45309',
  red: '#c0392b',
  blue: '#1e2160',
};

// ─── LOGO ────────────────────────────────────────────────────────────────────
const LogoFA = ({ height = 52 }) => (
  <img
    src="https://analise-asset.s3.us-east-2.amazonaws.com/dna-logo-site/2000619-19857-2217-61-2000619-1603390097.png"
    height={height}
    alt="Fragata e Antunes Advogados"
    style={{ display: 'block', objectFit: 'contain' }}
  />
);

// ─── DADOS ───────────────────────────────────────────────────────────────────
const USUARIOS_INIT = [
  {
    login: 'ricardo.alves',
    senha: 'Fragata@2026',
    nome: 'Ricardo Alves',
    cargo: 'Sócio · Saneamento',
  },
  {
    login: 'fragata',
    senha: 'FA@2026',
    nome: 'Fragata e Antunes',
    cargo: 'Acesso Geral',
  },
];

const CLIENTS = [
  {
    id: 'ar',
    name: 'Águas do Rio',
    short: 'AR',
    group: 'AEGEA / SPE',
    emoji: '💧',
    color: '#3b82f6',
    contacts: {
      medicao: 'ludmila.carneiro@aguasdorio.com.br',
      pc: 'samara.pontes@aguasdorio.com.br',
      nf: [
        'nfs.grupoaegea@aegea.com.br',
        'controlemedicoes.rj@aguasdorio.com.br',
      ],
      gestor: 'roberta.fonseca@aguasdorio.com.br',
      docusign: 'contratosR2@aegea.com.br',
    },
  },
  {
    id: 'rm',
    name: 'Rio+ Saneamento',
    short: 'RM',
    group: 'Águas do Brasil',
    emoji: '🌊',
    color: '#10b981',
    contacts: { financeiro: 'financeiro@riomaissaneamento.com.br' },
  },
  {
    id: 'gab',
    name: 'Grupo Águas do Brasil',
    short: 'GAB',
    group: 'GAB',
    emoji: '🏢',
    color: '#f59e0b',
    contacts: { financeiro: 'financeiro@aguasdobrasil.com.br' },
  },
  {
    id: 'sic',
    name: 'SICOOB',
    short: 'SIC',
    group: 'SICOOB',
    emoji: '🏦',
    color: '#8b5cf6',
    contacts: { financeiro: 'financeiro@sicoob.com.br' },
  },
];

const CONTRACTS_INIT = [
  {
    id: 'ar339',
    cid: 'ar',
    name: 'Contrato Principal — RJ.339.2024.OPX',
    type: 'Contencioso',
    signed: '01/08/2024',
    termino: '01/08/2026',
    adj: 'INPC',
    value: 5716082,
    sap: ['4600068614', '4600068617'],
    saldo: 1920288,
    medicaoAtual: 25,
    valorMedicaoAtual: 180388,
    dataPrevPagto: '10/04/2026',
    tabela: {
      jec_40: 132,
      vc_40: 192,
      jec_60: 198,
      vc_60: 288,
      acordo: 150,
      improcedencia: 80,
      extincao: 40,
    },
    nota: 'Valor original R$3.125.000 + 3º Aditivo R$2.591.082,84. Dados base: Projuris, congelados em 01/02.',
  },
  {
    id: 'ar014',
    cid: 'ar',
    name: 'Migração Lauro Rabha — RJ.014.2026.OPX',
    type: 'Contencioso',
    signed: '21/01/2026',
    termino: 'Indeterminado',
    adj: 'INPC',
    value: 1074030,
    sap: ['4600103473', '4600103545'],
    saldo: 726570,
    medicaoAtual: 2,
    valorMedicaoAtual: 24780,
    dataPrevPagto: '10/04/2026',
    tabela: {
      migrado_40: 120,
      migrado_60: 180,
      acordo: 150,
      improcedencia: 80,
      extincao: 40,
      arquivado: 90,
    },
    nota: 'Migração da carteira Lauro Rabha. Centro de custo GB11041002/GB41041002.',
  },
  {
    id: 'rm1',
    cid: 'rm',
    name: 'Contrato Principal 2022',
    type: 'Contencioso',
    signed: '10/06/2022',
    adj: 'IGPM',
    value: 38000,
    valorMedicaoAtual: 38000,
    dataPrevPagto: '15/04/2026',
    dueDay: 'Dia 15',
    nota: '',
  },
  {
    id: 'rm2',
    cid: 'rm',
    name: '1º Aditivo — 2023',
    type: 'Aditivo',
    signed: '01/02/2023',
    adj: 'IGPM',
    value: 12000,
    dueDay: 'Dia 15',
    nota: '',
  },
  {
    id: 'rm3',
    cid: 'rm',
    name: '2º Aditivo — 2024',
    type: 'Aditivo',
    signed: '15/07/2024',
    adj: 'IGPM',
    value: 8500,
    dueDay: 'Dia 15',
    nota: '',
  },
  {
    id: 'gab1',
    cid: 'gab',
    name: 'Contrato Principal GAB 2023',
    type: 'Contencioso',
    signed: '01/04/2023',
    adj: 'INPC',
    value: 52000,
    dueDay: 'Dia 20',
    nota: 'Cobertura de todas as concessionárias do grupo.',
  },
  {
    id: 'gab2',
    cid: 'gab',
    name: '1º Aditivo GAB — 2024',
    type: 'Aditivo',
    signed: '01/09/2024',
    adj: 'INPC',
    value: 15000,
    dueDay: 'Dia 20',
    nota: '',
  },
  {
    id: 'ar4',
    cid: 'ar',
    name: 'Pré-Contencioso — RJ.035.2026.OPX',
    type: 'Pré-Contencioso',
    signed: '2026',
    termino: 'Indeterminado',
    adj: 'Fixo',
    dueDay: 'BM até dia 15 · pgto dia 10 ou 25',
    tabela: {
      'SECONSERVA 40% entrada': 140,
      'SECONSERVA 60% encerramento': 210,
      'PROCON 40% entrada': 120,
      'PROCON 60% encerramento': 180,
      'Defensoria Pública por resposta': 140,
      'Ação Anulatória até R$50k': 4000,
      'Ação Anulatória R$50k–100k': 8000,
      'Ação Anulatória R$100k–300k': 10000,
      'Ação Anulatória R$300k–500k': 12000,
      'Ação Anulatória acima R$500k': 15000,
      'Êxito 10% benefício máx': 100000,
      'Caso migrado por pasta': 100,
    },
    nota: 'Escopo: SECONSERVA, PROCON, Defensoria Pública e Ações Anulatórias.',
  },
  {
    id: 'sic1',
    cid: 'sic',
    name: 'Secondment — Painel Conecta',
    type: 'Secondment',
    signed: '01/03/2025',
    adj: 'INPC',
    value: 14000,
    dueDay: 'Dia 10',
    nota: 'Cessão de colaboradora de TI para desenvolvimento do Painel Conecta.',
  },
];

const DOCUSIGN_AR = [
  {
    nome: 'Stephanny Andrade',
    email: 'stephanny.andrade@aguasdorio.com.br',
    cargo: 'AEGEA',
  },
  {
    nome: 'Ricardo Alves',
    email: 'ricardo.alves@fragataeantunes.com.br',
    cargo: 'Fragata e Antunes',
  },
  {
    nome: 'Roberta Valladares',
    email: 'roberta.fonseca@aguasdorio.com.br',
    cargo: 'Coordenadora AR',
  },
  {
    nome: 'Maria Gyrao',
    email: 'maria.gyrao@aguasdorio.com.br',
    cargo: 'Gestor da Área AR',
  },
];

const CYCLES = [
  {
    id: 'cy-ar339',
    cid: 'ar',
    contractId: 'ar339',
    bm: 'BM25',
    mes: 'Fev/2026',
    valor: 180388,
    pcs: [
      { bloco: 'AR1', pc: 'A definir', valor: 48840 },
      { bloco: 'AR4', pc: 'A definir', valor: 131548 },
    ],
    stages: [
      {
        key: 'medicao',
        label: 'Medição enviada',
        s: 'done',
        date: '04/03',
        by: 'Ludmila Louback',
      },
      {
        key: 'prazo',
        label: 'Prazo D+1',
        s: 'done',
        date: '05/03',
        by: 'Aceito',
      },
      {
        key: 'bm',
        label: 'BM enviado',
        s: 'done',
        date: '11/03',
        by: 'contratosR2@aegea',
      },
      {
        key: 'ds1',
        label: 'DS — Stephanny',
        s: 'done',
        date: '11/03',
        by: 'stephanny.andrade',
      },
      {
        key: 'ds2',
        label: 'DS — Ricardo',
        s: 'done',
        date: '11/03',
        by: 'ricardo.alves',
      },
      {
        key: 'ds3',
        label: 'DS — Roberta',
        s: 'done',
        date: '18/03',
        by: 'roberta.fonseca',
      },
      {
        key: 'ds4',
        label: 'DS — Maria G.',
        s: 'done',
        date: '20/03',
        by: 'maria.gyrao',
      },
      {
        key: 'pc',
        label: 'Ped. de Compra',
        s: 'done',
        date: '20/03',
        by: 'Samara Pontes',
      },
      {
        key: 'nf',
        label: 'Nota Fiscal',
        s: 'waiting',
        date: null,
        due: '21/03',
        by: 'Fragata — pendente',
      },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'pending',
        date: null,
        due: '10/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-ar014',
    cid: 'ar',
    contractId: 'ar014',
    bm: 'BM02',
    mes: 'Fev/2026',
    valor: 24780,
    pcs: [
      { bloco: 'AR1', pc: '4500760252', valor: 5060 },
      { bloco: 'AR4', pc: '4500760266', valor: 19720 },
    ],
    stages: [
      {
        key: 'medicao',
        label: 'Medição enviada',
        s: 'done',
        date: '05/03',
        by: 'Ludmila Louback',
      },
      {
        key: 'prazo',
        label: 'Prazo D+1',
        s: 'done',
        date: '06/03',
        by: 'Aceito',
      },
      {
        key: 'bm',
        label: 'BM enviado',
        s: 'done',
        date: '10/03',
        by: 'contratosR2@aegea',
      },
      {
        key: 'ds1',
        label: 'DS — Stephanny',
        s: 'done',
        date: '11/03',
        by: 'stephanny.andrade',
      },
      {
        key: 'ds2',
        label: 'DS — Ricardo',
        s: 'done',
        date: '13/03',
        by: 'ricardo.alves',
      },
      {
        key: 'ds3',
        label: 'DS — Roberta',
        s: 'done',
        date: '18/03',
        by: 'roberta.fonseca',
      },
      {
        key: 'ds4',
        label: 'DS — Maria G.',
        s: 'done',
        date: '20/03',
        by: 'maria.gyrao',
      },
      {
        key: 'pc',
        label: 'Ped. de Compra',
        s: 'done',
        date: '20/03',
        by: 'PC 4500760252+266',
      },
      {
        key: 'nf',
        label: 'Nota Fiscal',
        s: 'overdue',
        date: null,
        due: '21/03',
        by: '⚠ Prazo encerrado',
      },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'pending',
        date: null,
        due: '10/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-ar339-bm26',
    cid: 'ar',
    contractId: 'ar339',
    bm: 'BM26',
    mes: 'Jan/2026',
    valor: 164260,
    pcs: [
      { bloco: 'AR1', pc: '4500773884', valor: 47328 },
      { bloco: 'AR4', pc: '4500773879', valor: 116932 },
    ],
    stages: [
      {
        key: 'medicao',
        label: 'Medição enviada',
        s: 'done',
        date: '23/02',
        by: 'Ludmila Louback',
      },
      {
        key: 'prazo',
        label: 'Prazo D+1',
        s: 'done',
        date: '24/02',
        by: 'Aceito',
      },
      {
        key: 'bm',
        label: 'BM enviado',
        s: 'done',
        date: '20/03',
        by: 'Ytuany Goulart',
      },
      {
        key: 'ds1',
        label: 'DS — Stephanny',
        s: 'done',
        date: '20/03',
        by: 'stephanny.andrade',
      },
      {
        key: 'ds2',
        label: 'DS — Ricardo',
        s: 'done',
        date: '20/03',
        by: '16:05:17',
      },
      {
        key: 'ds3',
        label: 'DS — Roberta',
        s: 'waiting',
        date: null,
        due: 'Pendente',
        by: '⏳ Aguardando',
      },
      { key: 'ds4', label: 'DS — Maria G.', s: 'pending', date: null, by: '' },
      {
        key: 'pc',
        label: 'Ped. de Compra',
        s: 'done',
        date: null,
        by: 'PC 4500773884+879',
      },
      {
        key: 'nf',
        label: 'Nota Fiscal',
        s: 'pending',
        date: null,
        due: 'após DS',
        by: '',
      },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'pending',
        date: null,
        due: '10/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-rm1',
    cid: 'rm',
    contractId: 'rm1',
    bm: null,
    mes: 'Mar/2026',
    valor: 38000,
    pcs: [],
    stages: [
      { key: 'nf', label: 'NF emitida', s: 'done', date: '03/03', by: '' },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'waiting',
        date: null,
        due: '15/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-gab1',
    cid: 'gab',
    contractId: 'gab1',
    bm: null,
    mes: 'Mar/2026',
    valor: 52000,
    pcs: [],
    stages: [
      { key: 'nf', label: 'NF emitida', s: 'done', date: '03/03', by: '' },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'waiting',
        date: null,
        due: '20/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-gab2',
    cid: 'gab',
    contractId: 'gab2',
    bm: null,
    mes: 'Mar/2026',
    valor: 15000,
    pcs: [],
    stages: [
      {
        key: 'nf',
        label: 'NF emitida',
        s: 'overdue',
        date: null,
        due: '10/03',
        by: '⚠ Atrasada',
      },
      {
        key: 'pgto',
        label: 'Pagamento',
        s: 'pending',
        date: null,
        due: '20/04',
        by: '',
      },
    ],
  },
  {
    id: 'cy-sic1',
    cid: 'sic',
    contractId: 'sic1',
    bm: null,
    mes: 'Mar/2026',
    valor: 22000,
    pcs: [],
    stages: [
      { key: 'nf', label: 'NF emitida', s: 'done', date: '01/03', by: '' },
      { key: 'pgto', label: 'Pagamento', s: 'done', date: '10/03', by: '' },
    ],
  },
];

const ALERTS = [
  {
    id: 'a0',
    pri: 'high',
    cid: 'ar',
    contractId: 'ar339',
    status: 'pending',
    due: '24/03/2026',
    title: 'BM26 DocuSign pendente — Roberta e Maria Gyrao ainda não assinaram',
    desc: 'BM26 (RJ.339.2024.OPX, jan/2026, R$164.260) enviado em 20/03. Aguardando Roberta Valladares e Maria Gyrao. PCs 4500773884 e 4500773879 já emitidos.',
    to: ['roberta.fonseca@aguasdorio.com.br', 'maria.gyrao@aguasdorio.com.br'],
  },
  {
    id: 'a1',
    pri: 'high',
    cid: 'ar',
    contractId: 'ar014',
    status: 'overdue',
    due: '21/03/2026',
    title: 'NF BM02 (RJ.014.2026.OPX) não emitida — prazo 24h encerrado',
    desc: 'PC 4500760252 (R$5.060) e PC 4500760266 (R$19.720) emitidos em 20/03. NF deve ir para nfs.grupoaegea@aegea.com.br',
    to: ['financeiro@fragata.adv.br'],
  },
  {
    id: 'a2',
    pri: 'high',
    cid: 'ar',
    contractId: 'ar339',
    status: 'overdue',
    due: '21/03/2026',
    title: 'NF BM25 (RJ.339.2024.OPX) não emitida — prazo 24h encerrado',
    desc: 'DocuSign BM25 concluído em 20/03. NF de R$180.388 para nfs.grupoaegea@aegea.com.br',
    to: ['financeiro@fragata.adv.br'],
  },
  {
    id: 'a3',
    pri: 'high',
    cid: 'gab',
    contractId: 'gab2',
    status: 'overdue',
    due: '10/03/2026',
    title: 'NF GAB 1º Aditivo em atraso',
    desc: 'NF do 1º Aditivo GAB deveria ter sido emitida. Pagamento em 20/04 pode ser comprometido.',
    to: ['financeiro@fragata.adv.br'],
  },
  {
    id: 'a4',
    pri: 'medium',
    cid: 'ar',
    contractId: 'ar339',
    status: 'upcoming',
    due: '10/04/2026',
    title: 'Pagamento BM25 — RJ.339.2024.OPX previsto para 10/04',
    desc: 'Medição R$180.388 (Bloco I: R$48.840 + Bloco IV: R$131.548).',
    to: ['financeiro@fragata.adv.br'],
  },
  {
    id: 'a5',
    pri: 'medium',
    cid: 'ar',
    contractId: 'ar014',
    status: 'upcoming',
    due: '10/04/2026',
    title: 'Pagamento BM02 — RJ.014.2026.OPX previsto para 10/04',
    desc: 'Medição R$24.780 (AR1: R$5.060 + AR4: R$19.720).',
    to: ['financeiro@fragata.adv.br'],
  },
  {
    id: 'a6',
    pri: 'low',
    cid: 'rm',
    contractId: 'rm1',
    status: 'upcoming',
    due: '15/04/2026',
    title: 'Pagamento Rio+ Saneamento vence em 15/04',
    desc: 'NF emitida em 03/03. Verificar confirmação de pagamento.',
    to: ['financeiro@fragata.adv.br'],
  },
];

const TIPOS_CT = [
  'Contencioso',
  'Consultivo',
  'Aditivo',
  'Pré-Contencioso',
  'Secondment',
  'Trabalhista',
  'Imobiliário',
  'Outro',
];
const ADJS = ['INPC', 'IGPM', 'IPCA', 'Fixo'];
const BANK_FA = {
  banco: 'Itaú 341',
  agencia: '0310',
  conta: '08535-2',
  email: 'comunicapagamento@aegea.com.br',
};

// ─── HELPERS ─────────────────────────────────────────────────────────────────
const fmt = (v) =>
  new Intl.NumberFormat('pt-BR', {
    style: 'currency',
    currency: 'BRL',
    maximumFractionDigits: 0,
  }).format(v || 0);
const clnt = (id) => CLIENTS.find((c) => c.id === id);
const ctrt = (id) => CONTRACTS_INIT.find((c) => c.id === id);
const sColor = (s) =>
  ({
    done: '#10b981',
    waiting: '#f59e0b',
    overdue: '#ef4444',
    pending: '#3a3a6a',
  }[s] || '#3a3a6a');
const sIcon = (s) =>
  ({ done: '✓', waiting: '◷', overdue: '!', pending: '·' }[s] || '·');
const pColor = (p) =>
  ({ high: '#ef4444', medium: '#f59e0b', low: '#3b82f6' }[p] || '#64748b');

// ─── UI ATOMS ────────────────────────────────────────────────────────────────
const Tag = ({ label, color }) => (
  <span
    style={{
      display: 'inline-block',
      padding: '2px 9px',
      borderRadius: 100,
      fontSize: 11,
      fontWeight: 600,
      background: color + '22',
      color,
      border: `1px solid ${color}44`,
    }}
  >
    {label}
  </span>
);
const Dot = ({ status }) => (
  <div
    style={{
      width: 26,
      height: 26,
      borderRadius: '50%',
      flexShrink: 0,
      border: `2px solid ${sColor(status)}`,
      background: sColor(status) + (status === 'pending' ? '18' : '30'),
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      fontSize: status === 'done' ? 12 : 11,
      color: sColor(status),
      fontWeight: 700,
    }}
  >
    {sIcon(status)}
  </div>
);
const StageFlow = ({ stages }) => (
  <div
    style={{
      display: 'flex',
      alignItems: 'flex-start',
      overflowX: 'auto',
      paddingBottom: 4,
    }}
  >
    {stages.map((st, i) => (
      <div key={st.key} style={{ display: 'flex', alignItems: 'flex-start' }}>
        {i > 0 && (
          <div
            style={{
              width: 14,
              height: 2,
              background: st.s !== 'pending' ? sColor(st.s) + '55' : G.faint,
              marginTop: 12,
              flexShrink: 0,
            }}
          />
        )}
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 2,
            minWidth: 68,
            maxWidth: 68,
          }}
        >
          <Dot status={st.s} />
          <div
            style={{
              fontSize: 10,
              color: G.muted,
              textAlign: 'center',
              lineHeight: 1.3,
            }}
          >
            {st.label}
          </div>
          {st.date && (
            <div style={{ fontSize: 9, color: G.green, textAlign: 'center' }}>
              {st.date}
            </div>
          )}
          {!st.date && st.due && (
            <div
              style={{
                fontSize: 9,
                color: st.s === 'overdue' ? G.red : G.yellow,
                textAlign: 'center',
              }}
            >
              {st.due}
            </div>
          )}
          {st.by && (
            <div
              style={{
                fontSize: 8,
                color: G.faint,
                textAlign: 'center',
                overflow: 'hidden',
                textOverflow: 'ellipsis',
                whiteSpace: 'nowrap',
                maxWidth: 66,
              }}
            >
              {st.by}
            </div>
          )}
        </div>
      </div>
    ))}
  </div>
);
const Btn = ({ label, color, small, onClick, disabled }) => (
  <button
    onClick={onClick}
    disabled={disabled}
    style={{
      background: disabled ? G.faint : color || G.purple,
      color: '#fff',
      border: 'none',
      borderRadius: 8,
      padding: small ? '5px 12px' : '8px 16px',
      cursor: disabled ? 'default' : 'pointer',
      fontSize: small ? 11 : 13,
      fontWeight: 600,
      opacity: disabled ? 0.6 : 1,
      transition: 'opacity .15s',
      whiteSpace: 'nowrap',
    }}
  >
    {label}
  </button>
);
const OutlineBtn = ({ label, onClick }) => (
  <button
    onClick={onClick}
    style={{
      background: 'transparent',
      color: G.muted,
      border: `1px solid ${G.border}`,
      borderRadius: 8,
      padding: '7px 14px',
      cursor: 'pointer',
      fontSize: 12,
    }}
  >
    {label}
  </button>
);

// ─── LOGIN ───────────────────────────────────────────────────────────────────
function LoginScreen({ onLogin, usuarios }) {
  const [user, setUser] = useState('');
  const [pass, setPass] = useState('');
  const [erro, setErro] = useState('');
  const [loading, setLoading] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const inp = {
    width: '100%',
    background: '#f0f4ff',
    border: `1px solid ${G.border}`,
    borderRadius: 10,
    padding: '11px 14px',
    color: G.text,
    fontSize: 14,
    outline: 'none',
    boxSizing: 'border-box',
  };
  const entrar = () => {
    setErro('');
    setLoading(true);
    setTimeout(() => {
      const u = usuarios.find(
        (u) => u.login === user.trim() && u.senha === pass
      );
      if (u) {
        onLogin(u);
      } else {
        setErro('Usuário ou senha incorretos.');
        setLoading(false);
      }
    }, 700);
  };
  return (
    <div
      style={{
        minHeight: '100vh',
        background: G.bg,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontFamily: "'Inter',system-ui,sans-serif",
        padding: 20,
      }}
    >
      <div style={{ width: '100%', maxWidth: 400 }}>
        <div style={{ textAlign: 'center', marginBottom: 36 }}>
          <div
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              justifyContent: 'center',
              background: '#fff',
              borderRadius: 16,
              padding: '16px 28px',
              marginBottom: 16,
              boxShadow: '0 4px 32px rgba(30,33,96,0.18)',
            }}
          >
            <LogoFA height={72} />
          </div>
          <div
            style={{
              fontSize: 17,
              color: G.muted,
              marginTop: 4,
              fontWeight: 600,
            }}
          >
            Gestão de Honorários · Área de Saneamento
          </div>
        </div>
        <div
          style={{
            background: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 16,
            padding: 32,
          }}
        >
          <div style={{ fontWeight: 700, fontSize: 16, marginBottom: 6 }}>
            Acesso restrito
          </div>
          <div style={{ fontSize: 12, color: G.muted, marginBottom: 24 }}>
            Exclusivo para sócios e colaboradores autorizados.
          </div>
          <div style={{ marginBottom: 14 }}>
            <div style={{ fontSize: 12, color: G.muted, marginBottom: 6 }}>
              Usuário
            </div>
            <input
              style={inp}
              value={user}
              onChange={(e) => setUser(e.target.value)}
              placeholder="seu.usuario"
              onKeyDown={(e) => e.key === 'Enter' && entrar()}
            />
          </div>
          <div style={{ marginBottom: 20 }}>
            <div style={{ fontSize: 12, color: G.muted, marginBottom: 6 }}>
              Senha
            </div>
            <div style={{ position: 'relative' }}>
              <input
                style={{ ...inp, paddingRight: 44 }}
                type={showPw ? 'text' : 'password'}
                value={pass}
                onChange={(e) => setPass(e.target.value)}
                placeholder="••••••••"
                onKeyDown={(e) => e.key === 'Enter' && entrar()}
              />
              <button
                onClick={() => setShowPw((p) => !p)}
                style={{
                  position: 'absolute',
                  right: 12,
                  top: '50%',
                  transform: 'translateY(-50%)',
                  background: 'transparent',
                  border: 'none',
                  color: G.muted,
                  cursor: 'pointer',
                  fontSize: 14,
                }}
              >
                {showPw ? '🙈' : '👁'}
              </button>
            </div>
          </div>
          {erro && (
            <div
              style={{
                background: G.red + '15',
                border: `1px solid ${G.red}33`,
                borderRadius: 8,
                padding: '9px 14px',
                fontSize: 12,
                color: G.red,
                marginBottom: 16,
              }}
            >
              ⚠ {erro}
            </div>
          )}
          <button
            onClick={entrar}
            disabled={loading || !user || !pass}
            style={{
              width: '100%',
              background: G.grad,
              color: '#fff',
              border: 'none',
              borderRadius: 10,
              padding: '12px 0',
              fontSize: 14,
              fontWeight: 700,
              cursor: loading || !user || !pass ? 'default' : 'pointer',
              opacity: loading || !user || !pass ? 0.6 : 1,
            }}
          >
            {loading ? 'Verificando…' : 'Entrar'}
          </button>
        </div>
        <div
          style={{
            textAlign: 'center',
            marginTop: 18,
            fontSize: 11,
            color: G.faint,
          }}
        >
          Problemas de acesso? Contate o administrador do sistema.
        </div>
      </div>
    </div>
  );
}

// ─── DASHBOARD ───────────────────────────────────────────────────────────────
function Dashboard({ onNav, onEmail }) {
  const totalMensal = CONTRACTS_INIT.reduce(
    (s, c) => s + (c.valorMedicaoAtual || c.value || 0),
    0
  );
  const received = CYCLES.filter((c) => c.stages.at(-1)?.s === 'done').reduce(
    (s, c) => s + c.valor,
    0
  );
  const pending = CYCLES.filter((c) => c.stages.at(-1)?.s !== 'done').reduce(
    (s, c) => s + c.valor,
    0
  );
  const overdues = ALERTS.filter((a) => a.status === 'overdue').length;
  const kpis = [
    {
      label: 'Faturamento (fev/mar)',
      val: fmt(totalMensal),
      color: G.purple,
      icon: '💰',
    },
    { label: 'Recebido', val: fmt(received), color: G.green, icon: '✅' },
    { label: 'A Receber', val: fmt(pending), color: G.yellow, icon: '⏳' },
    {
      label: 'Alertas Urgentes',
      val: String(overdues),
      color: G.red,
      icon: '🚨',
      suffix: ' pendentes',
    },
  ];
  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 21, fontWeight: 800 }}>
          Gestão de Honorários
        </div>
        <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
          Fragata e Antunes · Saneamento · Ricardo Alves · Março 2026
        </div>
      </div>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(4,1fr)',
          gap: 14,
          marginBottom: 22,
        }}
      >
        {kpis.map((k) => (
          <div
            key={k.label}
            style={{
              background: G.card,
              border: `1px solid ${G.border}`,
              borderRadius: 12,
              padding: '16px 18px',
              borderTop: `3px solid ${k.color}`,
            }}
          >
            <div style={{ fontSize: 18 }}>{k.icon}</div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 800,
                color: k.color,
                margin: '6px 0 2px',
              }}
            >
              {k.val}
              {k.suffix || ''}
            </div>
            <div style={{ fontSize: 12, color: G.muted }}>{k.label}</div>
          </div>
        ))}
      </div>
      <div
        style={{
          background: G.card,
          border: `1px solid ${G.border}`,
          borderLeft: `3px solid ${G.red}`,
          borderRadius: 12,
          padding: '16px 20px',
          marginBottom: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 12,
          }}
        >
          <div>
            <div style={{ fontWeight: 700, fontSize: 15 }}>
              ⚠ Ação Urgente — Notas Fiscais Águas do Rio fev/2026
            </div>
            <div style={{ fontSize: 12, color: G.muted, marginTop: 3 }}>
              BM02 e BM25 assinados em 20/03. PCs recebidos. NFs com prazo 24h
              encerrado.
            </div>
          </div>
          <Btn label="Ver fluxo" small onClick={() => onNav('pagamentos')} />
        </div>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}
        >
          {[
            {
              bm: 'BM02 — RJ.014.2026.OPX',
              info: 'PC 4500760252 → R$5.060  ·  PC 4500760266 → R$19.720',
              total: 24780,
            },
            {
              bm: 'BM25 — RJ.339.2024.OPX',
              info: 'Bloco I → R$48.840  ·  Bloco IV → R$131.548',
              total: 180388,
            },
          ].map((b) => (
            <div
              key={b.bm}
              style={{
                background: G.red + '08',
                border: `1px solid ${G.red}33`,
                borderRadius: 8,
                padding: '10px 14px',
              }}
            >
              <div
                style={{
                  fontWeight: 700,
                  fontSize: 12,
                  color: G.red,
                  marginBottom: 4,
                }}
              >
                {b.bm}
              </div>
              <div style={{ fontSize: 11, color: G.muted, marginBottom: 6 }}>
                {b.info}
              </div>
              <div style={{ fontWeight: 700, fontSize: 14 }}>
                {fmt(b.total)}
              </div>
              <div style={{ fontSize: 10, color: G.faint, marginTop: 4 }}>
                NF → nfs.grupoaegea@aegea.com.br
              </div>
            </div>
          ))}
        </div>
      </div>
      <div
        style={{
          background: G.card,
          border: `1px solid ${G.border}`,
          borderRadius: 12,
          padding: '16px 20px',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 14,
          }}
        >
          <div style={{ fontWeight: 700 }}>🔔 Alertas Recentes</div>
          <OutlineBtn label="Ver todos" onClick={() => onNav('alertas')} />
        </div>
        {ALERTS.slice(0, 3).map((a) => {
          const c = clnt(a.cid);
          return (
            <div
              key={a.id}
              style={{
                display: 'flex',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 10,
                border: `1px solid ${G.border}`,
                marginBottom: 8,
                background: a.status === 'overdue' ? G.red + '08' : G.cardHover,
                borderLeft: `3px solid ${pColor(a.pri)}`,
              }}
            >
              <div style={{ flex: 1 }}>
                <div style={{ fontWeight: 600, fontSize: 12 }}>{a.title}</div>
                <div style={{ fontSize: 11, color: G.muted, marginTop: 2 }}>
                  {a.desc.substring(0, 110)}…
                </div>
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginTop: 6,
                    flexWrap: 'wrap',
                  }}
                >
                  <Tag label={c?.name || ''} color={c?.color || G.blue} />
                  <Tag
                    label={a.status === 'overdue' ? 'Em atraso' : 'Próximo'}
                    color={a.status === 'overdue' ? G.red : G.yellow}
                  />
                </div>
              </div>
              <Btn label="✉ E-mail" small onClick={() => onEmail(a)} />
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── PAYMENT FLOW ────────────────────────────────────────────────────────────
function PaymentFlow({ onEmail }) {
  const [filter, setFilter] = useState('all');
  const [pgtoModal, setPgtoModal] = useState(null);
  const cycles =
    filter === 'all' ? CYCLES : CYCLES.filter((c) => c.cid === filter);

  const PgtoModal = ({ cycle, onClose }) => {
    const [valor, setValor] = useState('');
    const [data, setData] = useState('');
    const [saved, setSaved] = useState(false);
    const contract = ctrt(cycle.contractId);
    return (
      <div
        style={{
          position: 'fixed',
          inset: 0,
          background: 'rgba(0,0,0,0.8)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          zIndex: 3000,
          padding: 20,
        }}
        onClick={(e) => {
          if (e.target === e.currentTarget) onClose();
        }}
      >
        <div
          style={{
            background: '#0e0e2a',
            border: `1px solid ${G.border}`,
            borderRadius: 16,
            padding: 28,
            maxWidth: 480,
            width: '100%',
          }}
        >
          <div style={{ fontWeight: 800, fontSize: 17, marginBottom: 6 }}>
            ✅ Confirmar Recebimento
          </div>
          <div style={{ fontSize: 12, color: G.muted, marginBottom: 18 }}>
            {contract?.name} · {cycle.bm || ''} · {cycle.mes}
          </div>
          <div
            style={{
              background: '#0a0a1e',
              borderRadius: 10,
              padding: '10px 14px',
              marginBottom: 14,
              fontSize: 11,
            }}
          >
            <div style={{ color: G.muted, marginBottom: 3 }}>
              E-mail automático de pagamento AEGEA:
            </div>
            <div style={{ color: G.green }}>{BANK_FA.email}</div>
            <div style={{ color: G.faint, marginTop: 2 }}>
              Conta Fragata: {BANK_FA.banco} · Ag. {BANK_FA.agencia} · Cc.{' '}
              {BANK_FA.conta}
            </div>
          </div>
          <div
            style={{
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: 10,
              marginBottom: 18,
            }}
          >
            {[
              ['Valor pago (R$)', 'ex: 180.388', valor, setValor],
              ['Data do pagamento', 'dd/mm/aaaa', data, setData],
            ].map(([lbl, ph, v, sv]) => (
              <div key={lbl}>
                <div style={{ fontSize: 11, color: G.muted, marginBottom: 4 }}>
                  {lbl}
                </div>
                <input
                  value={v}
                  onChange={(e) => sv(e.target.value)}
                  placeholder={ph}
                  style={{
                    width: '100%',
                    background: '#0a0a1e',
                    border: `1px solid ${G.border}`,
                    borderRadius: 8,
                    padding: '8px 12px',
                    color: G.text,
                    fontSize: 13,
                    boxSizing: 'border-box',
                  }}
                />
              </div>
            ))}
          </div>
          {!saved ? (
            <div style={{ display: 'flex', gap: 10 }}>
              <Btn
                label="✅ Confirmar"
                color={G.green}
                onClick={() => {
                  if (!valor || !data) {
                    alert('Preencha valor e data.');
                    return;
                  }
                  setSaved(true);
                  setTimeout(onClose, 1600);
                }}
              />
              <OutlineBtn label="Cancelar" onClick={onClose} />
            </div>
          ) : (
            <Tag label="✓ Registrado!" color={G.green} />
          )}
        </div>
      </div>
    );
  };

  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 21, fontWeight: 800 }}>Fluxo de Pagamento</div>
        <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
          Ciclos ativos com signatários DocuSign e pedidos de compra
        </div>
      </div>
      <div
        style={{ display: 'flex', gap: 8, marginBottom: 18, flexWrap: 'wrap' }}
      >
        {[{ id: 'all', name: 'Todos', color: G.purple }, ...CLIENTS].map(
          (c) => (
            <button
              key={c.id}
              onClick={() => setFilter(c.id)}
              style={{
                background: filter === c.id ? c.color + '25' : 'transparent',
                color: filter === c.id ? c.color : G.muted,
                border: `1px solid ${filter === c.id ? c.color : G.border}`,
                borderRadius: 20,
                padding: '5px 14px',
                cursor: 'pointer',
                fontSize: 12,
                fontWeight: 600,
              }}
            >
              {c.name || 'Todos'}
            </button>
          )
        )}
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
        {cycles.map((cycle) => {
          const c = clnt(cycle.cid),
            contract = ctrt(cycle.contractId);
          const hasIssue = cycle.stages.some((st) => st.s === 'overdue');
          const alert = ALERTS.find(
            (a) =>
              a.contractId === cycle.contractId &&
              (a.status === 'overdue' || a.status === 'pending')
          );
          return (
            <div
              key={cycle.id}
              style={{
                background: G.card,
                border: `1px solid ${G.border}`,
                borderLeft: `3px solid ${
                  hasIssue ? G.red : c?.color || G.purple
                }`,
                borderRadius: 12,
                padding: '14px 18px',
              }}
            >
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'flex-start',
                  marginBottom: 12,
                }}
              >
                <div>
                  <div
                    style={{
                      display: 'flex',
                      gap: 8,
                      alignItems: 'center',
                      flexWrap: 'wrap',
                      marginBottom: 6,
                    }}
                  >
                    <Tag label={c?.name || ''} color={c?.color || G.blue} />
                    {cycle.bm && <Tag label={cycle.bm} color={G.purple} />}
                    <Tag label={cycle.mes} color={G.faint} />
                    {hasIssue && (
                      <Tag label="⚠ Ação necessária" color={G.red} />
                    )}
                  </div>
                  <div style={{ fontWeight: 600, fontSize: 14 }}>
                    {contract?.name}
                  </div>
                </div>
                <div style={{ textAlign: 'right', flexShrink: 0 }}>
                  <div style={{ fontWeight: 800, fontSize: 16 }}>
                    {fmt(cycle.valor)}
                  </div>
                  {contract?.dataPrevPagto && (
                    <div
                      style={{ fontSize: 11, color: G.yellow, marginTop: 2 }}
                    >
                      ↳ Pgto: {contract.dataPrevPagto}
                    </div>
                  )}
                </div>
              </div>
              <StageFlow stages={cycle.stages} />
              {cycle.pcs?.length > 0 && (
                <div
                  style={{
                    display: 'flex',
                    gap: 8,
                    marginTop: 10,
                    flexWrap: 'wrap',
                  }}
                >
                  {cycle.pcs.map((pc) => (
                    <div
                      key={pc.bloco}
                      style={{
                        background: '#eef1fa',
                        border: `1px solid ${G.border}`,
                        borderRadius: 6,
                        padding: '5px 10px',
                        fontSize: 11,
                      }}
                    >
                      <span style={{ color: G.muted }}>{pc.bloco}: </span>
                      <span
                        style={{
                          color: pc.pc === 'A definir' ? G.yellow : G.green,
                          fontWeight: 600,
                        }}
                      >
                        {pc.pc}
                      </span>
                      <span style={{ color: G.muted }}> — {fmt(pc.valor)}</span>
                    </div>
                  ))}
                </div>
              )}
              <div
                style={{
                  display: 'flex',
                  justifyContent: 'flex-end',
                  gap: 8,
                  marginTop: 10,
                }}
              >
                {hasIssue && alert && (
                  <Btn
                    label="🚨 Enviar alerta"
                    color={G.red}
                    small
                    onClick={() => onEmail(alert)}
                  />
                )}
                {cycle.stages.some(
                  (st) =>
                    st.key === 'pgto' &&
                    (st.s === 'waiting' || st.s === 'pending')
                ) && (
                  <Btn
                    label="✅ Confirmar recebimento"
                    small
                    onClick={() => setPgtoModal(cycle)}
                  />
                )}
              </div>
            </div>
          );
        })}
      </div>
      {pgtoModal && (
        <PgtoModal cycle={pgtoModal} onClose={() => setPgtoModal(null)} />
      )}
    </div>
  );
}

// ─── CONTRATOS ───────────────────────────────────────────────────────────────
const EMPTY_CT = {
  cid: 'ar',
  name: '',
  type: 'Contencioso',
  signed: '',
  termino: '',
  adj: 'INPC',
  value: '',
  sap: '',
  saldo: '',
  valorMedicaoAtual: '',
  dataPrevPagto: '',
  dueDay: '',
  nota: '',
};

function NovoContratoModal({ onSave, onClose }) {
  const [form, setForm] = useState(EMPTY_CT);
  const f = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const inp = {
    width: '100%',
    background: '#0a0a1e',
    border: `1px solid ${G.border}`,
    borderRadius: 8,
    padding: '8px 12px',
    color: G.text,
    fontSize: 12,
    outline: 'none',
    boxSizing: 'border-box',
  };
  const lbl = {
    fontSize: 11,
    color: G.muted,
    marginBottom: 4,
    display: 'block',
  };
  const save = () => {
    if (!form.name.trim()) return alert('Preencha o nome do contrato.');
    onSave({
      ...form,
      id: 'ct-' + Date.now(),
      value: form.value
        ? Number(form.value.toString().replace(/\D/g, ''))
        : null,
      saldo: form.saldo
        ? Number(form.saldo.toString().replace(/\D/g, ''))
        : null,
      valorMedicaoAtual: form.valorMedicaoAtual
        ? Number(form.valorMedicaoAtual.toString().replace(/\D/g, ''))
        : null,
      sap: form.sap
        ? form.sap
            .split(',')
            .map((s) => s.trim())
            .filter(Boolean)
        : null,
    });
  };
  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.8)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 3000,
        padding: 20,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: '#0e0e2a',
          border: `1px solid ${G.border}`,
          borderRadius: 16,
          padding: 28,
          maxWidth: 640,
          width: '100%',
          maxHeight: '92vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            marginBottom: 20,
          }}
        >
          <div
            style={{
              fontWeight: 800,
              fontSize: 17,
              background: G.grad,
              WebkitBackgroundClip: 'text',
              WebkitTextFillColor: 'transparent',
            }}
          >
            + Novo Contrato
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: `1px solid ${G.border}`,
              color: G.muted,
              borderRadius: 6,
              padding: '3px 10px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
        <div
          style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 12 }}
        >
          <div style={{ gridColumn: '1/-1' }}>
            <label style={lbl}>Nome / Identificação *</label>
            <input
              style={inp}
              value={form.name}
              onChange={(e) => f('name', e.target.value)}
              placeholder="ex: Contrato Principal — RJ.XXX.2026.OPX"
            />
          </div>
          <div>
            <label style={lbl}>Cliente *</label>
            <select
              style={inp}
              value={form.cid}
              onChange={(e) => f('cid', e.target.value)}
            >
              {CLIENTS.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.emoji} {c.name}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={lbl}>Tipo</label>
            <select
              style={inp}
              value={form.type}
              onChange={(e) => f('type', e.target.value)}
            >
              {TIPOS_CT.map((t) => (
                <option key={t}>{t}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={lbl}>Início</label>
            <input
              style={inp}
              value={form.signed}
              onChange={(e) => f('signed', e.target.value)}
              placeholder="dd/mm/aaaa"
            />
          </div>
          <div>
            <label style={lbl}>Término</label>
            <input
              style={inp}
              value={form.termino}
              onChange={(e) => f('termino', e.target.value)}
              placeholder="dd/mm/aaaa ou Indeterminado"
            />
          </div>
          <div>
            <label style={lbl}>Valor do Contrato (R$)</label>
            <input
              style={inp}
              value={form.value}
              onChange={(e) => f('value', e.target.value)}
              placeholder="ex: 5000000"
            />
          </div>
          <div>
            <label style={lbl}>Valor Medição Atual (R$)</label>
            <input
              style={inp}
              value={form.valorMedicaoAtual}
              onChange={(e) => f('valorMedicaoAtual', e.target.value)}
              placeholder="ex: 180388"
            />
          </div>
          <div>
            <label style={lbl}>Saldo Restante (R$)</label>
            <input
              style={inp}
              value={form.saldo}
              onChange={(e) => f('saldo', e.target.value)}
              placeholder="ex: 1920000"
            />
          </div>
          <div>
            <label style={lbl}>Reajuste</label>
            <select
              style={inp}
              value={form.adj}
              onChange={(e) => f('adj', e.target.value)}
            >
              {ADJS.map((a) => (
                <option key={a}>{a}</option>
              ))}
            </select>
          </div>
          <div>
            <label style={lbl}>SAP (separar por vírgula)</label>
            <input
              style={inp}
              value={form.sap}
              onChange={(e) => f('sap', e.target.value)}
              placeholder="ex: 4600068614, 4600068617"
            />
          </div>
          <div>
            <label style={lbl}>Previsão de Pagamento</label>
            <input
              style={inp}
              value={form.dataPrevPagto}
              onChange={(e) => f('dataPrevPagto', e.target.value)}
              placeholder="ex: 10/04/2026 ou Dia 15"
            />
          </div>
          <div style={{ gridColumn: '1/-1' }}>
            <label style={lbl}>Observações</label>
            <textarea
              style={{
                ...inp,
                height: 72,
                resize: 'vertical',
                fontFamily: 'inherit',
              }}
              value={form.nota}
              onChange={(e) => f('nota', e.target.value)}
              placeholder="Notas sobre o contrato…"
            />
          </div>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 10,
            marginTop: 20,
            justifyContent: 'flex-end',
          }}
        >
          <OutlineBtn label="Cancelar" onClick={onClose} />
          <Btn label="✅ Criar Contrato" onClick={save} />
        </div>
      </div>
    </div>
  );
}

function ContractsList() {
  const [contracts, setContracts] = useState(CONTRACTS_INIT);
  const [sel, setSel] = useState(null);
  const [pdfs, setPdfs] = useState({});
  const [pdfTab, setPdfTab] = useState({});
  const [showNovo, setShowNovo] = useState(false);
  const selected = sel ? contracts.find((c) => c.id === sel) : null;
  const tab = sel ? pdfTab[sel] || 'info' : 'info';
  const COLS = [
    'Cliente',
    'Contrato',
    'Tipo',
    'Início',
    'Medição Atual',
    'Pagamento',
  ];
  const handleFile = (cid, e) => {
    const file = e.target.files[0];
    if (!file || file.type !== 'application/pdf') return;
    const url = URL.createObjectURL(file);
    setPdfs((p) => ({ ...p, [cid]: { url, name: file.name } }));
    setPdfTab((p) => ({ ...p, [cid]: 'pdf' }));
  };
  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div>
          <div style={{ fontSize: 21, fontWeight: 800 }}>Contratos</div>
          <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
            Clique em um contrato para ver detalhes ou anexar PDF
          </div>
        </div>
        <button
          onClick={() => setShowNovo(true)}
          style={{
            background: G.grad,
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '9px 18px',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          + Novo Contrato
        </button>
      </div>
      {showNovo && (
        <NovoContratoModal
          onSave={(c) => {
            setContracts((p) => [...p, c]);
            setShowNovo(false);
            setSel(c.id);
          }}
          onClose={() => setShowNovo(false)}
        />
      )}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: sel ? '420px 1fr' : '1fr',
          gap: 14,
          alignItems: 'start',
        }}
      >
        <div
          style={{
            background: G.card,
            border: `1px solid ${G.border}`,
            borderRadius: 12,
            overflow: 'hidden',
          }}
        >
          <table style={{ width: '100%', borderCollapse: 'collapse' }}>
            <thead>
              <tr
                style={{
                  background: '#e8ecf8',
                  borderBottom: `1px solid ${G.border}`,
                }}
              >
                {COLS.map((h) => (
                  <th
                    key={h}
                    style={{
                      padding: '10px 14px',
                      textAlign: 'left',
                      fontSize: 11,
                      color: G.muted,
                      fontWeight: 600,
                      whiteSpace: 'nowrap',
                    }}
                  >
                    {h}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {contracts.map((c, i) => {
                const client = clnt(c.cid);
                const isSelected = sel === c.id;
                return (
                  <tr
                    key={c.id}
                    onClick={() => setSel(sel === c.id ? null : c.id)}
                    style={{
                      borderBottom: `1px solid ${G.border}`,
                      cursor: 'pointer',
                      background: isSelected
                        ? client?.color + '15'
                        : i % 2
                        ? G.cardHover + '44'
                        : 'transparent',
                    }}
                  >
                    <td style={{ padding: '10px 14px' }}>
                      <Tag
                        label={client?.name || ''}
                        color={client?.color || G.blue}
                      />
                    </td>
                    <td style={{ padding: '10px 14px', maxWidth: 180 }}>
                      <div
                        style={{
                          fontWeight: 600,
                          fontSize: 12,
                          display: 'flex',
                          alignItems: 'center',
                          gap: 5,
                        }}
                      >
                        {c.name}
                        {pdfs[c.id] && (
                          <span style={{ fontSize: 10, color: G.green }}>
                            📎
                          </span>
                        )}
                      </div>
                      {c.sap && (
                        <div
                          style={{ fontSize: 10, color: G.faint, marginTop: 1 }}
                        >
                          SAP: {c.sap.join(' · ')}
                        </div>
                      )}
                    </td>
                    <td
                      style={{
                        padding: '10px 14px',
                        fontSize: 12,
                        color: G.muted,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.type}
                    </td>
                    <td
                      style={{
                        padding: '10px 14px',
                        fontSize: 12,
                        color: G.muted,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.signed || '—'}
                    </td>
                    <td
                      style={{
                        padding: '10px 14px',
                        fontWeight: 700,
                        color: G.green,
                        whiteSpace: 'nowrap',
                        fontSize: 13,
                      }}
                    >
                      {c.valorMedicaoAtual
                        ? fmt(c.valorMedicaoAtual)
                        : c.value
                        ? fmt(c.value)
                        : '—'}
                    </td>
                    <td
                      style={{
                        padding: '10px 14px',
                        fontSize: 12,
                        color: G.yellow,
                        whiteSpace: 'nowrap',
                      }}
                    >
                      {c.dataPrevPagto || c.dueDay || '—'}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
        {selected && (
          <div
            style={{
              background: G.card,
              border: `1px solid ${G.border}`,
              borderRadius: 12,
              overflow: 'hidden',
              display: 'flex',
              flexDirection: 'column',
            }}
          >
            <div
              style={{
                padding: '14px 18px',
                borderBottom: `1px solid ${G.border}`,
              }}
            >
              <div style={{ fontWeight: 700, fontSize: 14, marginBottom: 2 }}>
                {selected.name}
              </div>
              <div style={{ fontSize: 11, color: G.muted }}>
                {selected.type}
                {selected.signed ? ` · Início ${selected.signed}` : ''}
                {selected.termino ? ` · Término ${selected.termino}` : ''}
                {selected.adj ? ` · ${selected.adj}` : ''}
              </div>
            </div>
            <div
              style={{ display: 'flex', borderBottom: `1px solid ${G.border}` }}
            >
              {[
                { id: 'info', label: '📋 Informações' },
                {
                  id: 'pdf',
                  label: pdfs[selected.id]
                    ? '📄 Contrato PDF'
                    : '📎 Anexar PDF',
                },
              ].map((t) => (
                <button
                  key={t.id}
                  onClick={() =>
                    setPdfTab((p) => ({ ...p, [selected.id]: t.id }))
                  }
                  style={{
                    flex: 1,
                    padding: '10px 0',
                    background: tab === t.id ? G.purple + '22' : 'transparent',
                    color: tab === t.id ? '#c084fc' : G.muted,
                    border: 'none',
                    borderBottom:
                      tab === t.id
                        ? `2px solid ${G.purple}`
                        : '2px solid transparent',
                    cursor: 'pointer',
                    fontSize: 12,
                    fontWeight: tab === t.id ? 700 : 400,
                  }}
                >
                  {t.label}
                </button>
              ))}
            </div>
            {tab === 'info' && (
              <div
                style={{
                  padding: '16px 18px',
                  overflowY: 'auto',
                  maxHeight: 520,
                }}
              >
                {selected.nota && (
                  <div
                    style={{
                      fontSize: 12,
                      color: G.muted,
                      marginBottom: 14,
                      lineHeight: 1.6,
                    }}
                  >
                    {selected.nota}
                  </div>
                )}
                {selected.tabela && (
                  <>
                    <div
                      style={{
                        fontWeight: 600,
                        fontSize: 11,
                        color: G.muted,
                        letterSpacing: 0.5,
                        marginBottom: 8,
                      }}
                    >
                      TABELA DE PREÇOS
                    </div>
                    {Object.entries(selected.tabela).map(([k, v]) => (
                      <div
                        key={k}
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          padding: '6px 0',
                          borderBottom: `1px solid ${G.border}`,
                          fontSize: 12,
                        }}
                      >
                        <span style={{ color: G.muted }}>
                          {k.replace(/_/g, ' ')}
                        </span>
                        <span style={{ fontWeight: 700, color: G.green }}>
                          {fmt(v)}
                        </span>
                      </div>
                    ))}
                  </>
                )}
                {!selected.tabela && !selected.nota && (
                  <div
                    style={{
                      color: G.faint,
                      fontSize: 12,
                      textAlign: 'center',
                      paddingTop: 40,
                    }}
                  >
                    Sem informações adicionais.
                  </div>
                )}
                {selected.saldo && (
                  <div
                    style={{
                      marginTop: 14,
                      padding: '10px 14px',
                      background: '#0a0a1e',
                      borderRadius: 8,
                    }}
                  >
                    <div style={{ fontSize: 11, color: G.muted }}>
                      SALDO DO CONTRATO
                    </div>
                    <div
                      style={{
                        fontWeight: 800,
                        fontSize: 18,
                        color: G.yellow,
                        marginTop: 2,
                      }}
                    >
                      {fmt(selected.saldo)}
                    </div>
                  </div>
                )}
                {selected.sap && (
                  <div style={{ marginTop: 12, fontSize: 11, color: G.faint }}>
                    SAP: {selected.sap.join(' · ')}
                  </div>
                )}
              </div>
            )}
            {tab === 'pdf' && (
              <div
                style={{ display: 'flex', flexDirection: 'column', flex: 1 }}
              >
                {pdfs[selected.id] ? (
                  <>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        padding: '8px 14px',
                        background: '#0a0a1e',
                        borderBottom: `1px solid ${G.border}`,
                      }}
                    >
                      <span style={{ fontSize: 11, color: G.muted }}>
                        📎 {pdfs[selected.id].name}
                      </span>
                      <div style={{ display: 'flex', gap: 10 }}>
                        <a
                          href={pdfs[selected.id].url}
                          download={pdfs[selected.id].name}
                          style={{
                            fontSize: 11,
                            color: G.purple,
                            textDecoration: 'none',
                            fontWeight: 600,
                          }}
                        >
                          ⬇ Baixar
                        </a>
                        <button
                          onClick={() => {
                            URL.revokeObjectURL(pdfs[selected.id].url);
                            setPdfs((p) => {
                              const n = { ...p };
                              delete n[selected.id];
                              return n;
                            });
                            setPdfTab((p) => ({ ...p, [selected.id]: 'info' }));
                          }}
                          style={{
                            background: 'transparent',
                            border: 'none',
                            color: G.red,
                            cursor: 'pointer',
                            fontSize: 11,
                          }}
                        >
                          ✕ Remover
                        </button>
                      </div>
                    </div>
                    <iframe
                      src={pdfs[selected.id].url}
                      style={{
                        flex: 1,
                        width: '100%',
                        height: 520,
                        border: 'none',
                        background: '#fff',
                      }}
                      title="PDF"
                    />
                  </>
                ) : (
                  <div
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      justifyContent: 'center',
                      padding: 48,
                      gap: 16,
                    }}
                  >
                    <div style={{ fontSize: 48, opacity: 0.25 }}>📄</div>
                    <div
                      style={{ fontWeight: 600, fontSize: 14, color: G.muted }}
                    >
                      Nenhum PDF anexado
                    </div>
                    <div
                      style={{
                        fontSize: 12,
                        color: G.faint,
                        textAlign: 'center',
                        maxWidth: 260,
                      }}
                    >
                      Faça upload do contrato assinado para visualizá-lo aqui.
                    </div>
                    <label
                      style={{
                        background: G.grad,
                        color: '#fff',
                        borderRadius: 8,
                        padding: '9px 20px',
                        cursor: 'pointer',
                        fontSize: 13,
                        fontWeight: 600,
                        display: 'inline-flex',
                        alignItems: 'center',
                        gap: 7,
                      }}
                    >
                      📎 Selecionar PDF
                      <input
                        type="file"
                        accept="application/pdf"
                        style={{ display: 'none' }}
                        onChange={(e) => handleFile(selected.id, e)}
                      />
                    </label>
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

// ─── ALERTAS ─────────────────────────────────────────────────────────────────
function AlertsView({ onEmail }) {
  const groups = [
    { status: 'overdue', label: '🔴 Em Atraso', color: G.red },
    { status: 'pending', label: '🟡 Pendentes', color: G.yellow },
    { status: 'upcoming', label: '🔵 Próximos', color: G.blue },
  ];
  return (
    <div>
      <div style={{ marginBottom: 22 }}>
        <div style={{ fontSize: 21, fontWeight: 800 }}>
          Alertas e Notificações
        </div>
        <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
          Ações pendentes e vencimentos · BMs fev/2026
        </div>
      </div>
      {groups.map((grp) => {
        const items = ALERTS.filter((a) => a.status === grp.status);
        if (!items.length) return null;
        return (
          <div key={grp.status} style={{ marginBottom: 24 }}>
            <div
              style={{
                fontWeight: 700,
                fontSize: 14,
                color: grp.color,
                marginBottom: 10,
              }}
            >
              {grp.label}
            </div>
            {items.map((a) => {
              const c = clnt(a.cid),
                contract = ctrt(a.contractId);
              return (
                <div
                  key={a.id}
                  style={{
                    background: a.status === 'overdue' ? G.red + '08' : G.card,
                    border: `1px solid ${G.border}`,
                    borderLeft: `3px solid ${pColor(a.pri)}`,
                    borderRadius: 10,
                    padding: '12px 16px',
                    marginBottom: 8,
                  }}
                >
                  <div
                    style={{
                      display: 'flex',
                      justifyContent: 'space-between',
                      alignItems: 'flex-start',
                      gap: 12,
                    }}
                  >
                    <div style={{ flex: 1 }}>
                      <div
                        style={{
                          display: 'flex',
                          justifyContent: 'space-between',
                          alignItems: 'flex-start',
                        }}
                      >
                        <div style={{ fontWeight: 700, fontSize: 13 }}>
                          {a.title}
                        </div>
                        <div
                          style={{
                            fontSize: 11,
                            color: G.muted,
                            whiteSpace: 'nowrap',
                            marginLeft: 12,
                          }}
                        >
                          Prazo: {a.due}
                        </div>
                      </div>
                      <div
                        style={{
                          fontSize: 12,
                          color: G.muted,
                          marginTop: 4,
                          lineHeight: 1.5,
                        }}
                      >
                        {a.desc}
                      </div>
                      <div
                        style={{
                          display: 'flex',
                          gap: 8,
                          marginTop: 8,
                          flexWrap: 'wrap',
                          alignItems: 'center',
                        }}
                      >
                        <Tag label={c?.name || ''} color={c?.color || G.blue} />
                        <span style={{ fontSize: 11, color: G.faint }}>
                          {contract?.name}
                        </span>
                      </div>
                      <div
                        style={{ fontSize: 10, color: G.faint, marginTop: 5 }}
                      >
                        Para: {a.to.join(' · ')}
                      </div>
                    </div>
                    <Btn
                      label="✉ Gerar e-mail"
                      small
                      onClick={() => onEmail(a)}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        );
      })}
    </div>
  );
}

// ─── CLIENTES ────────────────────────────────────────────────────────────────
function ClientsView() {
  const [selCid, setSelCid] = useState('ar');
  const c = CLIENTS.find((x) => x.id === selCid);
  const contracts = CONTRACTS_INIT.filter((x) => x.cid === selCid);
  const total = contracts.reduce(
    (s, x) => s + (x.valorMedicaoAtual || x.value || 0),
    0
  );
  return (
    <div>
      <div style={{ marginBottom: 20 }}>
        <div style={{ fontSize: 21, fontWeight: 800 }}>Clientes</div>
        <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
          Carteira Saneamento · Ricardo Alves
        </div>
      </div>
      <div
        style={{ display: 'flex', gap: 10, marginBottom: 18, flexWrap: 'wrap' }}
      >
        {CLIENTS.map((x) => (
          <button
            key={x.id}
            onClick={() => setSelCid(x.id)}
            style={{
              background: selCid === x.id ? x.color + '25' : 'transparent',
              color: selCid === x.id ? x.color : G.muted,
              border: `1px solid ${selCid === x.id ? x.color : G.border}`,
              borderRadius: 20,
              padding: '6px 16px',
              cursor: 'pointer',
              fontSize: 13,
              fontWeight: 600,
            }}
          >
            {x.emoji} {x.name}
          </button>
        ))}
      </div>
      {c && (
        <div
          style={{
            background: G.card,
            border: `1px solid ${G.border}`,
            borderTop: `3px solid ${c.color}`,
            borderRadius: 12,
            padding: '20px 24px',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 14,
              marginBottom: 18,
            }}
          >
            <span style={{ fontSize: 32 }}>{c.emoji}</span>
            <div>
              <div style={{ fontWeight: 800, fontSize: 18 }}>{c.name}</div>
              <div style={{ fontSize: 13, color: G.muted }}>{c.group}</div>
            </div>
            <div style={{ marginLeft: 'auto', textAlign: 'right' }}>
              <div style={{ fontSize: 11, color: G.muted }}>
                FATURAMENTO CICLO ATUAL
              </div>
              <div style={{ fontSize: 20, fontWeight: 800, color: c.color }}>
                {fmt(total)}
              </div>
            </div>
          </div>
          <div
            style={{
              display: 'flex',
              flexDirection: 'column',
              gap: 8,
              marginBottom: 18,
            }}
          >
            {contracts.map((ct2) => (
              <div
                key={ct2.id}
                style={{
                  background: G.cardHover,
                  borderRadius: 10,
                  padding: '10px 14px',
                }}
              >
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'flex-start',
                  }}
                >
                  <div>
                    <div style={{ fontWeight: 600, fontSize: 13 }}>
                      {ct2.name}
                    </div>
                    <div style={{ fontSize: 11, color: G.faint, marginTop: 2 }}>
                      {ct2.type} · Início {ct2.signed} · {ct2.adj}
                    </div>
                    {ct2.nota && (
                      <div
                        style={{ fontSize: 11, color: G.muted, marginTop: 2 }}
                      >
                        {ct2.nota}
                      </div>
                    )}
                  </div>
                  <div style={{ textAlign: 'right', flexShrink: 0 }}>
                    <div
                      style={{ fontWeight: 700, color: G.green, fontSize: 14 }}
                    >
                      {ct2.valorMedicaoAtual
                        ? fmt(ct2.valorMedicaoAtual)
                        : ct2.value
                        ? fmt(ct2.value)
                        : '—'}
                    </div>
                    {ct2.dataPrevPagto && (
                      <div style={{ fontSize: 11, color: G.yellow }}>
                        Pgto: {ct2.dataPrevPagto}
                      </div>
                    )}
                    {ct2.saldo && (
                      <div style={{ fontSize: 11, color: G.muted }}>
                        Saldo: {fmt(ct2.saldo)}
                      </div>
                    )}
                  </div>
                </div>
                {ct2.sap && (
                  <div style={{ fontSize: 10, color: G.faint, marginTop: 5 }}>
                    SAP: {ct2.sap.join(' · ')}
                  </div>
                )}
              </div>
            ))}
          </div>
          {c.contacts && (
            <div
              style={{
                background: '#eef1fa',
                borderRadius: 10,
                padding: '12px 16px',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  color: G.muted,
                  marginBottom: 8,
                }}
              >
                CONTATOS
              </div>
              {Object.entries(c.contacts).map(([k, v]) => (
                <div
                  key={k}
                  style={{
                    fontSize: 11,
                    marginBottom: 4,
                    display: 'flex',
                    gap: 8,
                  }}
                >
                  <span
                    style={{
                      color: G.faint,
                      minWidth: 80,
                      textTransform: 'capitalize',
                    }}
                  >
                    {k}:
                  </span>
                  <span style={{ color: G.muted }}>
                    {Array.isArray(v) ? v.join(' · ') : v}
                  </span>
                </div>
              ))}
            </div>
          )}
          {selCid === 'ar' && (
            <div
              style={{
                background: G.purple + '10',
                borderRadius: 10,
                padding: '12px 16px',
                border: `1px solid ${G.purple}33`,
              }}
            >
              <div
                style={{
                  fontWeight: 600,
                  fontSize: 12,
                  color: G.purple,
                  marginBottom: 8,
                }}
              >
                SIGNATÁRIOS DOCUSIGN — ORDEM
              </div>
              {DOCUSIGN_AR.map((ds, i) => (
                <div
                  key={ds.email}
                  style={{
                    display: 'flex',
                    gap: 10,
                    alignItems: 'center',
                    marginBottom: 5,
                  }}
                >
                  <div
                    style={{
                      width: 20,
                      height: 20,
                      borderRadius: '50%',
                      background: G.purple + '33',
                      color: '#c084fc',
                      fontSize: 10,
                      fontWeight: 700,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    {i + 1}
                  </div>
                  <div>
                    <span style={{ fontSize: 12, fontWeight: 600 }}>
                      {ds.nome}
                    </span>
                    <span style={{ fontSize: 11, color: G.muted }}>
                      {' '}
                      · {ds.cargo}
                    </span>
                    <div style={{ fontSize: 10, color: G.faint }}>
                      {ds.email}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}

// ─── USUÁRIOS ────────────────────────────────────────────────────────────────
function UsuariosView({ usuarios, setUsuarios, usuarioAtual }) {
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [confirmDel, setConfirmDel] = useState(null);
  const [showPw, setShowPw] = useState(false);
  const EMPTY = { login: '', senha: '', nome: '', cargo: '' };
  const [form, setForm] = useState(EMPTY);
  const f = (k, v) => setForm((p) => ({ ...p, [k]: v }));
  const inp = {
    width: '100%',
    background: '#0a0a1e',
    border: `1px solid ${G.border}`,
    borderRadius: 8,
    padding: '8px 12px',
    color: G.text,
    fontSize: 13,
    outline: 'none',
    boxSizing: 'border-box',
  };
  const lbl = {
    fontSize: 11,
    color: G.muted,
    marginBottom: 4,
    display: 'block',
  };

  const openNovo = () => {
    setForm(EMPTY);
    setEditId(null);
    setShowForm(true);
  };
  const openEdit = (u) => {
    setForm({ ...u });
    setEditId(u.login);
    setShowForm(true);
  };
  const salvar = () => {
    if (!form.login.trim() || !form.senha.trim() || !form.nome.trim())
      return alert('Preencha usuário, senha e nome.');
    if (!editId && usuarios.find((u) => u.login === form.login.trim()))
      return alert('Usuário já existe.');
    if (editId) {
      setUsuarios((p) => p.map((u) => (u.login === editId ? { ...form } : u)));
    } else {
      setUsuarios((p) => [...p, { ...form, login: form.login.trim() }]);
    }
    setShowForm(false);
  };
  const excluir = (login) => {
    if (login === usuarioAtual.login)
      return alert('Você não pode excluir seu próprio usuário.');
    setUsuarios((p) => p.filter((u) => u.login !== login));
    setConfirmDel(null);
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 20,
        }}
      >
        <div>
          <div style={{ fontSize: 21, fontWeight: 800 }}>Usuários</div>
          <div style={{ fontSize: 13, color: G.muted, marginTop: 3 }}>
            Gerencie o acesso ao sistema
          </div>
        </div>
        <button
          onClick={openNovo}
          style={{
            background: G.grad,
            color: '#fff',
            border: 'none',
            borderRadius: 8,
            padding: '9px 18px',
            cursor: 'pointer',
            fontSize: 13,
            fontWeight: 700,
          }}
        >
          + Novo Usuário
        </button>
      </div>
      <div
        style={{
          background: G.card,
          border: `1px solid ${G.border}`,
          borderRadius: 12,
          overflow: 'hidden',
        }}
      >
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr
              style={{
                background: '#e8ecf8',
                borderBottom: `1px solid ${G.border}`,
              }}
            >
              {['Nome', 'Login', 'Cargo', 'Senha', ''].map((h) => (
                <th
                  key={h}
                  style={{
                    padding: '10px 16px',
                    textAlign: 'left',
                    fontSize: 11,
                    color: G.muted,
                    fontWeight: 600,
                  }}
                >
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {usuarios.map((u, i) => (
              <tr
                key={u.login}
                style={{
                  borderBottom: `1px solid ${G.border}`,
                  background: i % 2 ? G.cardHover + '44' : 'transparent',
                }}
              >
                <td
                  style={{
                    padding: '12px 16px',
                    fontWeight: 600,
                    fontSize: 13,
                  }}
                >
                  {u.nome}
                  {u.login === usuarioAtual.login && (
                    <span
                      style={{
                        marginLeft: 7,
                        fontSize: 10,
                        color: G.purple,
                        background: G.purple + '22',
                        padding: '2px 7px',
                        borderRadius: 20,
                        border: `1px solid ${G.purple}44`,
                      }}
                    >
                      você
                    </span>
                  )}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 12,
                    color: G.muted,
                    fontFamily: 'monospace',
                  }}
                >
                  {u.login}
                </td>
                <td
                  style={{ padding: '12px 16px', fontSize: 12, color: G.muted }}
                >
                  {u.cargo || '—'}
                </td>
                <td
                  style={{
                    padding: '12px 16px',
                    fontSize: 12,
                    color: G.faint,
                    fontFamily: 'monospace',
                  }}
                >
                  {'•'.repeat(Math.min(u.senha.length, 10))}
                </td>
                <td style={{ padding: '12px 16px' }}>
                  <div
                    style={{
                      display: 'flex',
                      gap: 6,
                      justifyContent: 'flex-end',
                    }}
                  >
                    <button
                      onClick={() => openEdit(u)}
                      style={{
                        background: G.purple + '22',
                        color: '#c084fc',
                        border: `1px solid ${G.purple}44`,
                        borderRadius: 6,
                        padding: '4px 12px',
                        cursor: 'pointer',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      ✏ Editar
                    </button>
                    <button
                      onClick={() => setConfirmDel(u.login)}
                      style={{
                        background: G.red + '15',
                        color: G.red,
                        border: `1px solid ${G.red}33`,
                        borderRadius: 6,
                        padding: '4px 12px',
                        cursor: 'pointer',
                        fontSize: 11,
                        fontWeight: 600,
                      }}
                    >
                      ✕ Excluir
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {showForm && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3000,
            padding: 20,
          }}
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowForm(false);
          }}
        >
          <div
            style={{
              background: '#0e0e2a',
              border: `1px solid ${G.border}`,
              borderRadius: 16,
              padding: 28,
              maxWidth: 440,
              width: '100%',
            }}
          >
            <div
              style={{
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center',
                marginBottom: 20,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: 16 }}>
                {editId ? 'Editar Usuário' : 'Novo Usuário'}
              </div>
              <button
                onClick={() => setShowForm(false)}
                style={{
                  background: 'transparent',
                  border: `1px solid ${G.border}`,
                  color: G.muted,
                  borderRadius: 6,
                  padding: '3px 10px',
                  cursor: 'pointer',
                }}
              >
                ✕
              </button>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
              <div>
                <label style={lbl}>Nome completo *</label>
                <input
                  style={inp}
                  value={form.nome}
                  onChange={(e) => f('nome', e.target.value)}
                  placeholder="ex: Ana Lima"
                />
              </div>
              <div>
                <label style={lbl}>Login *</label>
                <input
                  style={{ ...inp, opacity: editId ? 0.6 : 1 }}
                  value={form.login}
                  onChange={(e) => !editId && f('login', e.target.value)}
                  placeholder="ex: ana.lima"
                  disabled={!!editId}
                />
                {editId && (
                  <div style={{ fontSize: 10, color: G.faint, marginTop: 3 }}>
                    O login não pode ser alterado.
                  </div>
                )}
              </div>
              <div>
                <label style={lbl}>Cargo / Perfil</label>
                <input
                  style={inp}
                  value={form.cargo}
                  onChange={(e) => f('cargo', e.target.value)}
                  placeholder="ex: Sócio · Contencioso"
                />
              </div>
              <div>
                <label style={lbl}>Senha *</label>
                <div style={{ position: 'relative' }}>
                  <input
                    style={{ ...inp, paddingRight: 44 }}
                    type={showPw ? 'text' : 'password'}
                    value={form.senha}
                    onChange={(e) => f('senha', e.target.value)}
                    placeholder="mínimo 6 caracteres"
                  />
                  <button
                    onClick={() => setShowPw((p) => !p)}
                    style={{
                      position: 'absolute',
                      right: 10,
                      top: '50%',
                      transform: 'translateY(-50%)',
                      background: 'transparent',
                      border: 'none',
                      color: G.muted,
                      cursor: 'pointer',
                      fontSize: 14,
                    }}
                  >
                    {showPw ? '🙈' : '👁'}
                  </button>
                </div>
              </div>
            </div>
            <div
              style={{
                display: 'flex',
                gap: 10,
                marginTop: 20,
                justifyContent: 'flex-end',
              }}
            >
              <OutlineBtn label="Cancelar" onClick={() => setShowForm(false)} />
              <Btn
                label={editId ? '💾 Salvar' : '✅ Criar Usuário'}
                onClick={salvar}
              />
            </div>
          </div>
        </div>
      )}

      {confirmDel && (
        <div
          style={{
            position: 'fixed',
            inset: 0,
            background: 'rgba(0,0,0,0.8)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 3000,
            padding: 20,
          }}
        >
          <div
            style={{
              background: '#0e0e2a',
              border: `1px solid ${G.border}`,
              borderRadius: 16,
              padding: 28,
              maxWidth: 360,
              width: '100%',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, marginBottom: 12 }}>⚠️</div>
            <div style={{ fontWeight: 700, fontSize: 15, marginBottom: 8 }}>
              Excluir usuário?
            </div>
            <div style={{ fontSize: 13, color: G.muted, marginBottom: 20 }}>
              <strong style={{ color: G.text }}>{confirmDel}</strong> perderá o
              acesso imediatamente.
            </div>
            <div style={{ display: 'flex', gap: 10, justifyContent: 'center' }}>
              <OutlineBtn
                label="Cancelar"
                onClick={() => setConfirmDel(null)}
              />
              <Btn
                label="Excluir"
                color={G.red}
                onClick={() => excluir(confirmDel)}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── EMAIL MODAL ─────────────────────────────────────────────────────────────
function EmailModal({ alert: a, onClose }) {
  const [emailText, setEmailText] = useState('');
  const [subject, setSubject] = useState('');
  const [loading, setLoading] = useState(false);
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);
  const c = clnt(a.cid),
    contract = ctrt(a.contractId);

  const generate = async () => {
    setLoading(true);
    setEmailText('');
    try {
      const res = await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 1000,
          messages: [
            {
              role: 'user',
              content: `Você é assistente do escritório Fragata e Antunes Advogados, Área de Saneamento, responsável Ricardo Alves.

ALERTA: ${a.title}
SITUAÇÃO: ${a.desc}
CLIENTE: ${c?.name} (${c?.group})
CONTRATO: ${contract?.name}
PRAZO: ${a.due}
PRIORIDADE: ${
                a.pri === 'high'
                  ? 'URGENTE'
                  : a.pri === 'medium'
                  ? 'ATENÇÃO'
                  : 'INFORMAÇÃO'
              }
DESTINATÁRIOS: ${a.to.join(', ')}

Regras: linguagem formal e objetiva, cite contrato e BM/PC quando relevante, indique ação esperada e prazo.
Assinatura: Ricardo Alves | Sócio | Fragata e Antunes Advogados | Área de Saneamento

Retorne APENAS:
ASSUNTO: [assunto]

[corpo]`,
            },
          ],
        }),
      });
      const data = await res.json();
      const text =
        data.content?.find((b) => b.type === 'text')?.text || 'Erro ao gerar.';
      const subj = text.split('\n').find((l) => l.startsWith('ASSUNTO:'));
      if (subj) setSubject(subj.replace('ASSUNTO:', '').trim());
      setEmailText(text.replace(/^ASSUNTO:.*\n?/, '').trim());
    } catch (e) {
      setEmailText('Erro de conexão.');
    }
    setLoading(false);
  };

  const send = async () => {
    setSending(true);
    try {
      await fetch('https://api.anthropic.com/v1/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          model: 'claude-sonnet-4-20250514',
          max_tokens: 500,
          messages: [
            {
              role: 'user',
              content: `Send email via Gmail. To: ${a.to.join(
                ', '
              )}. Subject: ${subject}. Body: ${emailText}`,
            },
          ],
          mcp_servers: [
            {
              type: 'url',
              url: 'https://gmail.mcp.claude.com/mcp',
              name: 'gmail-mcp',
            },
          ],
        }),
      });
    } catch (e) {}
    setSending(false);
    setSent(true);
    setTimeout(() => {
      setSent(false);
      onClose();
    }, 2200);
  };

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.75)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 2000,
        padding: 20,
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        style={{
          background: '#0e0e2a',
          border: `1px solid ${G.border}`,
          borderRadius: 16,
          padding: 28,
          maxWidth: 700,
          width: '100%',
          maxHeight: '90vh',
          overflowY: 'auto',
        }}
      >
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'flex-start',
            marginBottom: 18,
          }}
        >
          <div>
            <div style={{ fontWeight: 800, fontSize: 17 }}>
              ✉ Gerar E-mail de Alerta
            </div>
            <div style={{ fontSize: 12, color: G.muted, marginTop: 3 }}>
              {a.title}
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'transparent',
              border: `1px solid ${G.border}`,
              color: G.muted,
              borderRadius: 6,
              padding: '3px 10px',
              cursor: 'pointer',
            }}
          >
            ✕
          </button>
        </div>
        <div
          style={{
            display: 'flex',
            gap: 8,
            marginBottom: 16,
            flexWrap: 'wrap',
          }}
        >
          <Tag label={c?.name || ''} color={c?.color || G.blue} />
          <Tag
            label={
              a.pri === 'high'
                ? '🔴 Urgente'
                : a.pri === 'medium'
                ? '🟡 Atenção'
                : '🔵 Info'
            }
            color={pColor(a.pri)}
          />
        </div>
        {subject && (
          <div
            style={{
              background: '#0a0a1e',
              borderRadius: 8,
              padding: '7px 14px',
              marginBottom: 10,
              fontSize: 12,
            }}
          >
            <span style={{ color: G.muted }}>Assunto: </span>
            <span style={{ fontWeight: 600 }}>{subject}</span>
          </div>
        )}
        <div
          style={{
            background: '#0a0a1e',
            borderRadius: 10,
            padding: 16,
            minHeight: 200,
            marginBottom: 14,
            border: `1px solid ${G.border}`,
          }}
        >
          {loading ? (
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                height: 160,
                gap: 12,
                color: G.muted,
              }}
            >
              <div
                style={{
                  width: 20,
                  height: 20,
                  border: `2px solid ${G.purple}`,
                  borderTop: '2px solid transparent',
                  borderRadius: '50%',
                  animation: 'spin .8s linear infinite',
                }}
              />
              Gerando…
            </div>
          ) : emailText ? (
            <pre
              style={{
                fontSize: 13,
                color: G.text,
                whiteSpace: 'pre-wrap',
                fontFamily: 'inherit',
                margin: 0,
                lineHeight: 1.6,
              }}
            >
              {emailText}
            </pre>
          ) : (
            <div
              style={{
                color: G.faint,
                textAlign: 'center',
                paddingTop: 60,
                fontSize: 13,
              }}
            >
              Clique em "Gerar com IA" para criar o rascunho
            </div>
          )}
        </div>
        <div style={{ fontSize: 11, color: G.faint, marginBottom: 14 }}>
          Para: {a.to.join(' · ')}
        </div>
        <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
          <Btn
            label={loading ? '⏳ Gerando…' : '✨ Gerar com IA'}
            onClick={generate}
            disabled={loading}
          />
          {emailText && !sent && (
            <Btn
              label={sending ? '⏳ Enviando…' : '📤 Enviar via Gmail'}
              color={G.green}
              onClick={send}
              disabled={sending}
            />
          )}
          {sent && <Tag label="✓ E-mail enviado!" color={G.green} />}
          <OutlineBtn label="Fechar" onClick={onClose} />
        </div>
      </div>
      <style>{`@keyframes spin{to{transform:rotate(360deg)}}`}</style>
    </div>
  );
}

// ─── APP ROOT ────────────────────────────────────────────────────────────────
export default function App() {
  const [usuarios, setUsuarios] = useState(USUARIOS_INIT);
  const [usuario, setUsuario] = useState(null);
  const [view, setView] = useState('dashboard');
  const [modal, setModal] = useState(null);

  if (!usuario) return <LoginScreen onLogin={setUsuario} usuarios={usuarios} />;

  const overdues = ALERTS.filter((a) => a.status === 'overdue').length;
  const NAV = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard' },
    { id: 'pagamentos', icon: '💳', label: 'Fluxo de Pagamento' },
    { id: 'contratos', icon: '📋', label: 'Contratos' },
    { id: 'alertas', icon: '🔔', label: 'Alertas', badge: overdues },
    { id: 'clientes', icon: '🏢', label: 'Clientes' },
    { id: 'usuarios', icon: '👥', label: 'Usuários' },
  ];

  return (
    <div
      style={{
        display: 'flex',
        minHeight: '100vh',
        background: G.bg,
        fontFamily: "'Inter',system-ui,sans-serif",
        color: G.text,
        fontSize: 14,
      }}
    >
      <style>{`*{box-sizing:border-box}::-webkit-scrollbar{width:4px;height:4px}::-webkit-scrollbar-thumb{background:#c0c8e8;border-radius:2px}button:not(:disabled):hover{opacity:.85!important}`}</style>

      {/* Sidebar */}
      <div
        style={{
          width: 210,
          minHeight: '100vh',
          background: '#1e2160',
          borderRight: `1px solid #16195a`,
          display: 'flex',
          flexDirection: 'column',
          position: 'sticky',
          top: 0,
          height: '100vh',
        }}
      >
        <div
          style={{
            padding: '16px 12px 12px',
            borderBottom: `1px solid rgba(255,255,255,0.15)`,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#fff',
          }}
        >
          <LogoFA height={44} />
        </div>
        <div style={{ flex: 1, padding: '12px 8px' }}>
          {NAV.map((n) => {
            const active = view === n.id;
            return (
              <div
                key={n.id}
                onClick={() => setView(n.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 9,
                  padding: '9px 12px',
                  borderRadius: 8,
                  marginBottom: 3,
                  cursor: 'pointer',
                  fontSize: 12,
                  fontWeight: active ? 700 : 400,
                  background: active ? 'rgba(255,255,255,0.15)' : 'transparent',
                  color: active ? '#ffffff' : 'rgba(255,255,255,0.6)',
                  border: `1px solid ${
                    active ? 'rgba(255,255,255,0.3)' : 'transparent'
                  }`,
                  transition: 'all .15s',
                }}
              >
                <span style={{ fontSize: 14 }}>{n.icon}</span>
                <span style={{ flex: 1 }}>{n.label}</span>
                {n.badge > 0 && (
                  <span
                    style={{
                      background: G.red,
                      color: '#fff',
                      borderRadius: '50%',
                      width: 16,
                      height: 16,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 9,
                      fontWeight: 700,
                    }}
                  >
                    {n.badge}
                  </span>
                )}
              </div>
            );
          })}
        </div>
        <div
          style={{
            padding: '14px 16px',
            borderTop: `1px solid rgba(255,255,255,0.15)`,
          }}
        >
          <div style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>
            LOGADO COMO
          </div>
          <div
            style={{
              fontWeight: 700,
              fontSize: 13,
              marginTop: 3,
              color: '#fff',
            }}
          >
            {usuario.nome}
          </div>
          <div
            style={{
              fontSize: 11,
              color: 'rgba(255,255,255,0.55)',
              marginBottom: 8,
            }}
          >
            {usuario.cargo}
          </div>
          <button
            onClick={() => setUsuario(null)}
            style={{
              background: 'transparent',
              border: `1px solid rgba(255,255,255,0.2)`,
              color: 'rgba(255,255,255,0.5)',
              borderRadius: 6,
              padding: '4px 10px',
              cursor: 'pointer',
              fontSize: 11,
              width: '100%',
            }}
          >
            Sair
          </button>
        </div>
      </div>

      {/* Main */}
      <div style={{ flex: 1, overflow: 'auto', padding: '28px 32px' }}>
        {view === 'dashboard' && (
          <Dashboard onNav={setView} onEmail={setModal} />
        )}
        {view === 'pagamentos' && <PaymentFlow onEmail={setModal} />}
        {view === 'contratos' && <ContractsList />}
        {view === 'alertas' && <AlertsView onEmail={setModal} />}
        {view === 'clientes' && <ClientsView />}
        {view === 'usuarios' && (
          <UsuariosView
            usuarios={usuarios}
            setUsuarios={setUsuarios}
            usuarioAtual={usuario}
          />
        )}
      </div>

      {modal && <EmailModal alert={modal} onClose={() => setModal(null)} />}
    </div>
  );
}
