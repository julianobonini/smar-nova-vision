import { ReactNode, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  RotateCcw,
  Send,
} from 'lucide-react';
import { FormCheckbox, FormInput, FormSelect } from '@/components/ui/forms';
import { ActionButton } from '@/components/ui/buttons';
import { Progress } from '@/components/ui/progress';
import { cn } from '@/lib/utils';
import { ComponentDoc, DocSection, PropsTable, UsageNote, VariantSection } from '../_docs';

/* ============================================================
 * Tipos e primitivas de stepper
 * ============================================================ */

type StepDef = { title: string; description?: string };

/* --------- StepperHorizontal: etapas numeradas em linha ---- */
function StepperHorizontal({
  steps,
  current,
  onStepClick,
  className,
}: {
  steps: StepDef[];
  current: number;
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  return (
    <ol className={cn('flex items-start', className)}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const clickable = !!onStepClick && done;
        return (
          <li key={s.title} className={cn('flex items-start', i < steps.length - 1 && 'flex-1')}>
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick?.(i)}
              className={cn(
                'flex flex-col items-center gap-1.5 text-center shrink-0',
                clickable ? 'cursor-pointer' : 'cursor-default',
              )}
            >
              <span
                className={cn(
                  'h-8 w-8 rounded-full grid place-items-center text-xs font-bold border transition-colors',
                  done
                    ? 'bg-primary border-primary text-primary-foreground'
                    : active
                      ? 'border-2 border-primary text-primary bg-primary/10'
                      : 'border-border text-muted-foreground bg-surface-container',
                )}
              >
                {done ? <Check size={14} /> : i + 1}
              </span>
              <span
                className={cn(
                  'text-[11px] font-semibold leading-tight max-w-[90px]',
                  active ? 'text-foreground' : done ? 'text-foreground/70' : 'text-muted-foreground',
                )}
              >
                {s.title}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span
                className={cn(
                  'mt-4 h-px flex-1 mx-2 transition-colors',
                  i < current ? 'bg-primary' : 'bg-border',
                )}
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* --------- StepperVertical: etapas empilhadas à esquerda --- */
function StepperVertical({
  steps,
  current,
  onStepClick,
  className,
}: {
  steps: StepDef[];
  current: number;
  onStepClick?: (index: number) => void;
  className?: string;
}) {
  return (
    <ol className={cn('space-y-0.5', className)}>
      {steps.map((s, i) => {
        const done = i < current;
        const active = i === current;
        const clickable = !!onStepClick && done;
        return (
          <li key={s.title}>
            <button
              type="button"
              disabled={!clickable}
              onClick={() => clickable && onStepClick?.(i)}
              className={cn(
                'w-full flex items-start gap-3 rounded-xl px-3 py-2.5 text-left transition-colors',
                active ? 'bg-primary/10' : clickable ? 'hover:bg-surface-container cursor-pointer' : 'cursor-default',
              )}
            >
              <span
                className={cn(
                  'h-7 w-7 shrink-0 rounded-full grid place-items-center text-[11px] font-bold border transition-colors mt-0.5',
                  done
                    ? 'bg-primary border-primary text-primary-foreground'
                    : active
                      ? 'border-2 border-primary text-primary bg-primary/10'
                      : 'border-border text-muted-foreground bg-surface-container',
                )}
              >
                {done ? <Check size={12} /> : i + 1}
              </span>
              <span className="min-w-0">
                <p
                  className={cn(
                    'text-sm font-semibold leading-tight',
                    active ? 'text-primary' : done ? 'text-foreground' : 'text-muted-foreground',
                  )}
                >
                  {s.title}
                </p>
                {s.description && (
                  <p className="text-[11px] text-muted-foreground mt-0.5">{s.description}</p>
                )}
              </span>
            </button>
            {i < steps.length - 1 && (
              <span className={cn('ml-[27px] h-3 w-px block', done ? 'bg-primary/40' : 'bg-border')} />
            )}
          </li>
        );
      })}
    </ol>
  );
}

/* --------- StepperProgress: barra de progresso compacta ---- */
function StepperProgress({ steps, current }: { steps: StepDef[]; current: number }) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between text-[11px]">
        <span className="font-semibold text-foreground">{steps[current].title}</span>
        <span className="text-muted-foreground">
          Etapa {current + 1} de {steps.length}
        </span>
      </div>
      <Progress value={((current + 1) / steps.length) * 100} className="h-1.5" />
    </div>
  );
}

/* --------- Linha de revisão (rótulo + valor) --------------- */
function ReviewRow({ label, value }: { label: string; value?: ReactNode }) {
  return (
    <div className="flex items-center justify-between gap-4 px-4 py-2.5">
      <span className="text-xs text-muted-foreground">{label}</span>
      <span className="text-sm font-medium text-right">{value || '—'}</span>
    </div>
  );
}

/* ============================================================
 * Demo 1 — Wizard horizontal completo (4 etapas + revisão)
 * ============================================================ */

const H_STEPS: StepDef[] = [
  { title: 'Dados pessoais', description: 'Identificação' },
  { title: 'Endereço', description: 'Localização' },
  { title: 'Conta', description: 'Acesso' },
  { title: 'Revisão', description: 'Confirmação' },
];

type Values = {
  nome: string;
  email: string;
  telefone: string;
  tipo: string;
  cep: string;
  cidade: string;
  uf: string;
  logradouro: string;
  numero: string;
  empresa: string;
  plano: string;
  aceite: boolean;
};

const INITIAL: Values = {
  nome: '',
  email: '',
  telefone: '',
  tipo: '',
  cep: '',
  cidade: '',
  uf: '',
  logradouro: '',
  numero: '',
  empresa: '',
  plano: '',
  aceite: false,
};

function validateStep(step: number, v: Values): Partial<Record<keyof Values, string>> {
  const e: Partial<Record<keyof Values, string>> = {};
  if (step === 0) {
    if (!v.nome.trim()) e.nome = 'Informe o nome completo.';
    if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'E-mail inválido.';
    if (!v.telefone.trim()) e.telefone = 'Informe um telefone.';
  }
  if (step === 1) {
    if (!v.cep.trim()) e.cep = 'Informe o CEP.';
    if (!v.cidade.trim()) e.cidade = 'Informe a cidade.';
    if (!v.uf) e.uf = 'Selecione a UF.';
    if (!v.logradouro.trim()) e.logradouro = 'Informe o logradouro.';
  }
  if (step === 2) {
    if (!v.empresa.trim()) e.empresa = 'Informe a empresa.';
    if (!v.plano) e.plano = 'Selecione um plano.';
    if (!v.aceite) e.aceite = 'É necessário aceitar os termos.';
  }
  return e;
}

function HorizontalWizardDemo() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<Values>(INITIAL);
  const [errors, setErrors] = useState<Partial<Record<keyof Values, string>>>({});
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);

  const set = <K extends keyof Values>(key: K, val: Values[K]) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const next = () => {
    const e = validateStep(step, values);
    setErrors(e);
    if (Object.keys(e).length === 0) setStep((s) => Math.min(s + 1, H_STEPS.length - 1));
  };

  const submit = () => {
    setSending(true);
    setTimeout(() => {
      setSending(false);
      setDone(true);
    }, 900);
  };

  const reset = () => {
    setStep(0);
    setValues(INITIAL);
    setErrors({});
    setDone(false);
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center space-y-3">
        <CheckCircle2 className="mx-auto text-success" size={40} />
        <h4 className="font-display font-bold text-lg">Cadastro enviado!</h4>
        <p className="text-sm text-muted-foreground max-w-sm mx-auto">
          Os dados de <span className="font-semibold text-foreground">{values.nome}</span> foram
          registrados com sucesso.
        </p>
        <ActionButton label="Reiniciar" icon={RotateCcw} variant="outline" size="sm" onClick={reset} />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/40 bg-background p-6 space-y-6 shadow-ambient">
      <StepperHorizontal steps={H_STEPS} current={step} onStepClick={(i) => setStep(i)} />

      <div className="min-h-[230px]">
        {step === 0 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="Nome completo"
              required
              value={values.nome}
              onChange={(e) => set('nome', e.target.value)}
              error={errors.nome}
              placeholder="Juliano Bonini"
              containerClassName="sm:col-span-2"
            />
            <FormInput
              label="E-mail"
              required
              type="email"
              value={values.email}
              onChange={(e) => set('email', e.target.value)}
              error={errors.email}
              placeholder="nome@empresa.com"
            />
            <FormInput
              label="Telefone"
              required
              value={values.telefone}
              onChange={(e) => set('telefone', e.target.value)}
              error={errors.telefone}
              placeholder="(11) 90000-0000"
            />
            <div className="sm:col-span-2">
              <FormSelect
                label="Tipo de pessoa"
                placeholder="Selecione"
                options={[
                  { value: 'fisica', label: 'Física' },
                  { value: 'juridica', label: 'Jurídica' },
                ]}
                value={values.tipo}
                onValueChange={(v) => set('tipo', v)}
              />
            </div>
          </div>
        )}

        {step === 1 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="CEP"
              required
              value={values.cep}
              onChange={(e) => set('cep', e.target.value)}
              error={errors.cep}
              placeholder="00000-000"
            />
            <FormInput
              label="Cidade"
              required
              value={values.cidade}
              onChange={(e) => set('cidade', e.target.value)}
              error={errors.cidade}
              placeholder="São Paulo"
            />
            <div className="sm:col-span-2">
              <FormSelect
                label="UF"
                required
                placeholder="Selecione"
                options={[
                  { value: 'sp', label: 'SP' },
                  { value: 'rj', label: 'RJ' },
                  { value: 'mg', label: 'MG' },
                  { value: 'pr', label: 'PR' },
                ]}
                value={values.uf}
                onValueChange={(v) => set('uf', v)}
              />
            </div>
            <FormInput
              label="Logradouro"
              required
              value={values.logradouro}
              onChange={(e) => set('logradouro', e.target.value)}
              error={errors.logradouro}
              placeholder="Av. Brasil, 1500"
              containerClassName="sm:col-span-2"
            />
            <FormInput
              label="Número"
              value={values.numero}
              onChange={(e) => set('numero', e.target.value)}
              placeholder="1500"
            />
          </div>
        )}

        {step === 2 && (
          <div className="grid gap-4 sm:grid-cols-2">
            <FormInput
              label="Empresa"
              required
              value={values.empresa}
              onChange={(e) => set('empresa', e.target.value)}
              error={errors.empresa}
              placeholder="Nova Smar S/A"
              containerClassName="sm:col-span-2"
            />
            <div className="sm:col-span-2">
              <FormSelect
                label="Plano"
                required
                placeholder="Selecione o plano"
                options={[
                  { value: 'start', label: 'Start' },
                  { value: 'pro', label: 'Pro' },
                  { value: 'enterprise', label: 'Enterprise' },
                ]}
                value={values.plano}
                onValueChange={(v) => set('plano', v)}
              />
            </div>
            <div className="sm:col-span-2">
              <FormCheckbox
                variant="card"
                checked={values.aceite}
                onCheckedChange={(c) => set('aceite', c === true)}
                label="Aceito os termos de uso e a política de privacidade"
                description="Seus dados serão tratados conforme a LGPD."
                error={errors.aceite}
              />
            </div>
          </div>
        )}

        {step === 3 && (
          <div className="rounded-xl border border-border/40 bg-surface-container/50 divide-y divide-border/30">
            <ReviewRow label="Nome" value={values.nome} />
            <ReviewRow label="E-mail" value={values.email} />
            <ReviewRow label="Telefone" value={values.telefone} />
            <ReviewRow label="Tipo de pessoa" value={values.tipo === 'juridica' ? 'Jurídica' : 'Física'} />
            <ReviewRow label="CEP" value={values.cep} />
            <ReviewRow label="Cidade / UF" value={[values.cidade, values.uf?.toUpperCase()].filter(Boolean).join(' / ')} />
            <ReviewRow label="Logradouro" value={[values.logradouro, values.numero].filter(Boolean).join(', ')} />
            <ReviewRow label="Empresa" value={values.empresa} />
            <ReviewRow label="Plano" value={values.plano} />
          </div>
        )}
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-border/30">
        <ActionButton
          label="Voltar"
          icon={ArrowLeft}
          variant="outline"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
        />
        <span className="text-[11px] text-muted-foreground">
          Etapa {step + 1} de {H_STEPS.length}
        </span>
        {step < H_STEPS.length - 1 ? (
          <ActionButton label="Avançar" iconRight={ArrowRight} size="sm" onClick={next} />
        ) : (
          <ActionButton label="Enviar cadastro" icon={Send} size="sm" loading={sending} onClick={submit} />
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * Demo 2 — Wizard vertical (onboarding)
 * ============================================================ */

const V_STEPS: StepDef[] = [
  { title: 'Perfil', description: 'Quem você é' },
  { title: 'Preferências', description: 'Idioma e tema' },
  { title: 'Notificações', description: 'Como avisar' },
];

type VValues = { nome: string; usuario: string; idioma: string; alertas: boolean; novidades: boolean };

function VerticalWizardDemo() {
  const [step, setStep] = useState(0);
  const [values, setValues] = useState<VValues>({
    nome: '',
    usuario: '',
    idioma: '',
    alertas: true,
    novidades: false,
  });
  const [errors, setErrors] = useState<Partial<Record<keyof VValues, string>>>({});
  const [done, setDone] = useState(false);

  const set = <K extends keyof VValues>(key: K, val: VValues[K]) => {
    setValues((v) => ({ ...v, [key]: val }));
    setErrors((e) => ({ ...e, [key]: undefined }));
  };

  const next = () => {
    const e: Partial<Record<keyof VValues, string>> = {};
    if (step === 0) {
      if (!values.nome.trim()) e.nome = 'Informe seu nome.';
      if (!values.usuario.trim()) e.usuario = 'Informe um usuário.';
    }
    if (step === 1 && !values.idioma) e.idioma = 'Selecione o idioma.';
    setErrors(e);
    if (Object.keys(e).length === 0) {
      if (step < V_STEPS.length - 1) setStep((s) => s + 1);
      else setDone(true);
    }
  };

  if (done) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-8 text-center space-y-2">
        <CheckCircle2 className="mx-auto text-success" size={36} />
        <h4 className="font-display font-bold">Tudo pronto, {values.nome}!</h4>
        <p className="text-sm text-muted-foreground">Preferências salvas com sucesso.</p>
        <ActionButton
          label="Recomeçar"
          icon={RotateCcw}
          variant="outline"
          size="sm"
          onClick={() => {
            setStep(0);
            setDone(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/40 bg-background p-6 shadow-ambient grid gap-6 md:grid-cols-[230px_1fr]">
      <div>
        <StepperVertical steps={V_STEPS} current={step} onStepClick={(i) => setStep(i)} />
      </div>
      <div className="min-h-[200px] space-y-4">
        {step === 0 && (
          <>
            <FormInput
              label="Nome"
              required
              value={values.nome}
              onChange={(e) => set('nome', e.target.value)}
              error={errors.nome}
              placeholder="Seu nome"
            />
            <FormInput
              label="Usuário"
              required
              value={values.usuario}
              onChange={(e) => set('usuario', e.target.value)}
              error={errors.usuario}
              placeholder="usuario.smarnet"
            />
          </>
        )}
        {step === 1 && (
          <FormSelect
            label="Idioma padrão"
            required
            placeholder="Selecione"
            options={[
              { value: 'pt-BR', label: 'Português (BR)' },
              { value: 'en', label: 'English' },
              { value: 'es', label: 'Español' },
            ]}
            value={values.idioma}
            onValueChange={(v) => set('idioma', v)}
          />
        )}
        {step === 2 && (
          <div className="space-y-3">
            <FormCheckbox
              variant="card"
              checked={values.alertas}
              onCheckedChange={(c) => set('alertas', c === true)}
              label="Alertas operacionais"
              description="Avisos críticos de produção e estoque."
            />
            <FormCheckbox
              variant="card"
              checked={values.novidades}
              onCheckedChange={(c) => set('novidades', c === true)}
              label="Novidades do SmarNet"
              description="Comunicados e lançamentos mensais."
            />
          </div>
        )}
        <div className="flex items-center justify-between pt-2 border-t border-border/30">
          <ActionButton
            label="Voltar"
            icon={ArrowLeft}
            variant="outline"
            size="sm"
            disabled={step === 0}
            onClick={() => setStep((s) => Math.max(s - 1, 0))}
          />
          <ActionButton
            label={step === V_STEPS.length - 1 ? 'Concluir' : 'Continuar'}
            iconRight={step === V_STEPS.length - 1 ? Check : ArrowRight}
            size="sm"
            onClick={next}
          />
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 * Demo 3 — Wizard compacto com barra de progresso
 * ============================================================ */

const P_STEPS: StepDef[] = [
  { title: 'Código do pedido' },
  { title: 'Cliente' },
  { title: 'Confirmação' },
];

function ProgressWizardDemo() {
  const [step, setStep] = useState(0);
  const [codigo, setCodigo] = useState('');
  const [cliente, setCliente] = useState('');
  const [done, setDone] = useState(false);

  if (done) {
    return (
      <div className="rounded-2xl border border-success/30 bg-success/5 p-6 text-center space-y-2">
        <CheckCircle2 className="mx-auto text-success" size={32} />
        <p className="text-sm">
          Pedido <span className="font-semibold text-foreground">{codigo || '—'}</span> confirmado
          para <span className="font-semibold text-foreground">{cliente || '—'}</span>.
        </p>
        <ActionButton
          label="Novo pedido"
          icon={RotateCcw}
          variant="outline"
          size="sm"
          onClick={() => {
            setStep(0);
            setCodigo('');
            setCliente('');
            setDone(false);
          }}
        />
      </div>
    );
  }

  return (
    <div className="rounded-2xl border border-border/40 bg-background p-5 space-y-4 shadow-ambient">
      <StepperProgress steps={P_STEPS} current={step} />
      <div className="min-h-[80px]">
        {step === 0 && (
          <FormInput
            label="Código do pedido"
            value={codigo}
            onChange={(e) => setCodigo(e.target.value)}
            placeholder="PED-000123"
          />
        )}
        {step === 1 && (
          <FormInput
            label="Cliente"
            value={cliente}
            onChange={(e) => setCliente(e.target.value)}
            placeholder="Nome do cliente"
          />
        )}
        {step === 2 && (
          <div className="rounded-xl border border-border/40 bg-surface-container/50 divide-y divide-border/30">
            <ReviewRow label="Pedido" value={codigo} />
            <ReviewRow label="Cliente" value={cliente} />
          </div>
        )}
      </div>
      <div className="flex items-center justify-between">
        <ActionButton
          label="Voltar"
          icon={ArrowLeft}
          variant="outline"
          size="sm"
          disabled={step === 0}
          onClick={() => setStep((s) => Math.max(s - 1, 0))}
        />
        {step < P_STEPS.length - 1 ? (
          <ActionButton label="Continuar" iconRight={ArrowRight} size="sm" onClick={() => setStep((s) => s + 1)} />
        ) : (
          <ActionButton label="Confirmar" icon={Check} size="sm" onClick={() => setDone(true)} />
        )}
      </div>
    </div>
  );
}

/* ============================================================
 * Página
 * ============================================================ */

export default function WizardFormPage() {
  return (
    <ComponentDoc
      summary="Modelo de formulário passo a passo (wizard): stepper de etapas numeradas com validação por etapa, navegação Voltar/Avançar, revisão final e estado de sucesso. Três variações — horizontal, vertical e barra de progresso — prontas para cadastros longos, onboarding e assistentes."
      importPath="padrão de página + @/components/ui/forms"
    >
      <DocSection
        title="Wizard horizontal"
        description="O modelo clássico: etapas numeradas no topo, uma seção de campos por etapa, validação antes de avançar, revisão e envio."
      >
        <VariantSection
          title="Cadastro em 4 etapas com revisão"
          description="Circule entre etapas clicando nos círculos já concluídos. A validação roda a cada clique em Avançar."
          preview={<HorizontalWizardDemo />}
          code={`const steps = [
  { title: 'Dados pessoais', description: 'Identificação' },
  { title: 'Endereço', description: 'Localização' },
  { title: 'Conta', description: 'Acesso' },
  { title: 'Revisão', description: 'Confirmação' },
];

const [step, setStep] = useState(0);
const [values, setValues] = useState(INITIAL);
const [errors, setErrors] = useState({});

const next = () => {
  const e = validateStep(step, values);
  setErrors(e);
  if (!Object.keys(e).length) setStep((s) => s + 1);
};

<div className="rounded-2xl border border-border/40 bg-background p-6 space-y-6">
  <StepperHorizontal steps={steps} current={step} onStepClick={setStep} />

  {step === 0 && (
    <FormInput label="Nome" required error={errors.nome} ... />
  )}
  {step === 3 && <ReviewRow label="Nome" value={values.nome} />}

  <div className="flex items-center justify-between border-t border-border/30 pt-4">
    <ActionButton label="Voltar" variant="outline" disabled={step === 0} ... />
    <ActionButton
      label={step === steps.length - 1 ? 'Enviar cadastro' : 'Avançar'}
      onClick={step === steps.length - 1 ? submit : next}
    />
  </div>
</div>`}
        />
      </DocSection>

      <DocSection
        title="Wizard vertical"
        description="Etapa atual destacada em coluna à esquerda; ideal para formulários longos com muitos campos por etapa (onboarding, configurações)."
      >
        <VariantSection
          title="Onboarding em 3 etapas"
          preview={<VerticalWizardDemo />}
          code={`<div className="grid gap-6 md:grid-cols-[230px_1fr] rounded-2xl border border-border/40 bg-background p-6">
  <StepperVertical steps={steps} current={step} onStepClick={setStep} />

  <div className="space-y-4">
    {step === 0 && <FormInput label="Nome" required ... />}
    {step === 1 && <FormSelect label="Idioma" options={...} ... />}
    {step === 2 && (
      <FormCheckbox variant="card" label="Alertas operacionais" ... />
    )}

    <div className="flex items-center justify-between border-t border-border/30 pt-2">
      <ActionButton label="Voltar" variant="outline" disabled={step === 0} ... />
      <ActionButton label={step === last ? 'Concluir' : 'Continuar'} ... />
    </div>
  </div>
</div>`}
        />
      </DocSection>

      <DocSection
        title="Variante compacta"
        description="Barra de progresso + contador de etapas. Use em fluxos curtos (2–3 etapas) dentro de dialogs ou painéis estreitos."
      >
        <VariantSection
          title="Confirmação de pedido em 3 etapas"
          preview={<ProgressWizardDemo />}
          code={`<div className="rounded-2xl border border-border/40 bg-background p-5 space-y-4">
  <StepperProgress steps={steps} current={step} />

  {step === 0 && <FormInput label="Código do pedido" ... />}
  {step === 1 && <FormInput label="Cliente" ... />}
  {step === 2 && (
    <div className="rounded-xl border border-border/40 bg-surface-container/50">
      <ReviewRow label="Pedido" value={codigo} />
      <ReviewRow label="Cliente" value={cliente} />
    </div>
  )}

  <div className="flex items-center justify-between">
    <ActionButton label="Voltar" variant="outline" disabled={step === 0} ... />
    <ActionButton label={step === last ? 'Confirmar' : 'Continuar'} ... />
  </div>
</div>`}
        />

        <PropsTable
          title="Stepper — props"
          rows={[
            {
              name: 'steps',
              type: '{ title: string; description?: string }[]',
              required: true,
              description: 'Definição das etapas, na ordem.',
            },
            {
              name: 'current',
              type: 'number',
              required: true,
              description: 'Índice da etapa ativa (0-based).',
            },
            {
              name: 'onStepClick',
              type: '(index: number) => void',
              description:
                'Permite pular para etapas já concluídas (índices anteriores ao current).',
            },
            {
              name: 'className',
              type: 'string',
              description: 'Classes extras do container (horizontal e vertical).',
            },
          ]}
        />
      </DocSection>

      <UsageNote type="tip">
        Valide a etapa atual antes de permitir Avançar e limpe o erro do campo assim que o usuário
        digitar. Mantenha os valores de todas as etapas em um único objeto de estado, exiba uma
        revisão antes do envio e limite o fluxo a no máximo 5 etapas — mais que isso, prefira o
        wizard vertical ou quebre em formulários separados.
      </UsageNote>
    </ComponentDoc>
  );
}
