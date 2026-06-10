import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import {
  Moon, Sun, Calendar, Bot, DollarSign, BarChart3, Brain, Bell,
  Layers, Zap, LineChart, Sparkles, Check, Star, Instagram, Twitter, Linkedin, ArrowRight,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Social — Automatize sua presença nas redes" },
      { name: "description", content: "Gerencie Instagram, TikTok, Facebook e campanhas de anúncios pagos em um só lugar. Automação inteligente com IA." },
      { property: "og:title", content: "Social — Automatize sua presença nas redes" },
      { property: "og:description", content: "Automação de postagens e gestão de Meta Ads + TikTok Ads em um só lugar." },
    ],
  }),
  component: Landing,
});

function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    const stored = localStorage.getItem("theme");
    const prefers = window.matchMedia("(prefers-color-scheme: dark)").matches;
    const isDark = stored ? stored === "dark" : prefers;
    setDark(isDark);
    document.documentElement.classList.toggle("dark", isDark);
  }, []);
  const toggle = () => {
    setDark((d) => {
      const next = !d;
      document.documentElement.classList.toggle("dark", next);
      localStorage.setItem("theme", next ? "dark" : "light");
      return next;
    });
  };
  return { dark, toggle };
}

function Container({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1200px] px-6", className)}>{children}</div>;
}

function Header() {
  const { dark, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 border-b border-border/60 bg-background/80 backdrop-blur-xl">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="grid h-8 w-8 place-items-center rounded-lg bg-primary text-primary-foreground">
            <Sparkles className="h-4 w-4" />
          </div>
          <span className="text-lg font-semibold tracking-tight">Social</span>
        </a>
        <nav className="hidden items-center gap-8 md:flex">
          {["Recursos", "Preços", "Blog", "Docs"].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} className="text-sm text-muted-foreground transition-colors hover:text-foreground">{l}</a>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <button onClick={toggle} aria-label="Alternar tema" className="grid h-9 w-9 place-items-center rounded-md text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
            {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
          </button>
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex">Fazer Login</Button>
          <Button size="sm">Começar Grátis</Button>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_color-mix(in_oklab,_var(--foreground)_8%,_transparent)_1px,_transparent_0)] [background-size:32px_32px]" />
      </div>
      <Container className="text-center">
        <div className="mx-auto mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-card/50 px-3 py-1 text-xs text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-primary" />
          Novo: Otimização automática com IA
        </div>
        <h1 className="mx-auto max-w-4xl text-5xl font-semibold tracking-tight md:text-6xl lg:text-7xl">
          Automatize sua presença nas redes.{" "}
          <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">Otimize seus anúncios.</span>
        </h1>
        <p className="mx-auto mt-6 max-w-2xl text-lg text-muted-foreground">
          Gerencie Instagram, TikTok, Facebook e campanhas de anúncios em um só lugar. Sem complexidade.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-3">
          <Button size="lg" className="h-12 px-6">Começar Grátis <ArrowRight className="h-4 w-4" /></Button>
          <Button size="lg" variant="outline" className="h-12 px-6">Ver Demo</Button>
        </div>
        <DashboardMockup />
      </Container>
    </section>
  );
}

function DashboardMockup() {
  return (
    <div className="relative mx-auto mt-16 max-w-5xl">
      <div className="absolute -inset-4 -z-10 rounded-3xl bg-gradient-to-tr from-primary/30 via-cyan-400/20 to-transparent blur-2xl" />
      <div className="overflow-hidden rounded-2xl border border-border bg-card/80 shadow-2xl backdrop-blur-xl">
        <div className="flex items-center gap-2 border-b border-border bg-muted/40 px-4 py-3">
          <span className="h-3 w-3 rounded-full bg-red-400/80" />
          <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
          <span className="h-3 w-3 rounded-full bg-green-400/80" />
          <span className="ml-3 text-xs text-muted-foreground">app.social.io / dashboard</span>
        </div>
        <div className="grid grid-cols-12 gap-4 p-6">
          <div className="col-span-3 space-y-2">
            {["Visão Geral", "Postagens", "Anúncios", "Analytics", "Configurações"].map((i, idx) => (
              <div key={i} className={cn("rounded-lg px-3 py-2 text-sm", idx === 0 ? "bg-primary/10 text-primary" : "text-muted-foreground")}>{i}</div>
            ))}
          </div>
          <div className="col-span-9 space-y-4">
            <div className="grid grid-cols-3 gap-3">
              {[
                { l: "Alcance", v: "248.3K", d: "+12.4%" },
                { l: "Engajamento", v: "8.92%", d: "+3.1%" },
                { l: "ROAS", v: "4.2x", d: "+0.8x" },
              ].map((s) => (
                <div key={s.l} className="rounded-xl border border-border bg-background/60 p-4">
                  <div className="text-xs text-muted-foreground">{s.l}</div>
                  <div className="mt-1 text-2xl font-semibold">{s.v}</div>
                  <div className="mt-1 text-xs text-primary">{s.d}</div>
                </div>
              ))}
            </div>
            <div className="h-40 rounded-xl border border-border bg-background/60 p-4">
              <div className="mb-3 text-xs text-muted-foreground">Performance · últimos 30 dias</div>
              <svg viewBox="0 0 400 100" className="h-24 w-full">
                <path d="M0,80 C50,60 80,30 130,40 C180,50 220,20 270,25 C320,30 360,10 400,15" fill="none" stroke="currentColor" className="text-primary" strokeWidth="2" />
                <path d="M0,80 C50,60 80,30 130,40 C180,50 220,20 270,25 C320,30 360,10 400,15 L400,100 L0,100 Z" fill="currentColor" className="text-primary/10" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const painPoints = [
  { from: "Múltiplas abas abertas", to: "Centralizar tudo", icon: Layers },
  { from: "Anúncios manuais", to: "Automação inteligente", icon: Zap },
  { from: "Sem visão unificada", to: "Analytics em tempo real", icon: LineChart },
  { from: "Otimização lenta", to: "IA decidindo por você", icon: Brain },
];

function PainPoints() {
  return (
    <section className="border-t border-border py-24">
      <Container>
        <SectionHeading eyebrow="Problemas" title="Do caos à clareza" subtitle="O que era complicado agora é automático." />
        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map(({ from, to, icon: Icon }) => (
            <div key={from} className="group rounded-2xl border border-border bg-card p-6 transition-all hover:border-primary/40 hover:shadow-lg">
              <div className="mb-4 grid h-10 w-10 place-items-center rounded-lg bg-primary/10 text-primary">
                <Icon className="h-5 w-5" />
              </div>
              <div className="text-sm text-muted-foreground line-through">{from}</div>
              <div className="mt-2 text-lg font-medium">{to}</div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const features = [
  { icon: Calendar, title: "Agendamento de Postagens", desc: "Planeje semanas de conteúdo em minutos." },
  { icon: Bot, title: "Auto-Posting", desc: "Publicação automática no melhor horário." },
  { icon: DollarSign, title: "Gerenciador de Anúncios", desc: "Meta Ads e TikTok Ads em um painel." },
  { icon: BarChart3, title: "Analytics Unificado", desc: "Todas as métricas, uma visão clara." },
  { icon: Brain, title: "Otimização com IA", desc: "Claude analisa e ajusta campanhas por você." },
  { icon: Bell, title: "Notificações Automáticas", desc: "Alertas só quando realmente importa." },
];

function Features() {
  return (
    <section id="recursos" className="border-t border-border py-24">
      <Container>
        <SectionHeading eyebrow="Recursos" title="Tudo que você precisa, nada que você não precisa" subtitle="Uma plataforma desenhada para times que pensam em performance." />
        <div className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-border bg-border md:grid-cols-2 lg:grid-cols-3">
          {features.map(({ icon: Icon, title, desc }) => (
            <div key={title} className="group bg-card p-8 transition-colors hover:bg-accent/40">
              <Icon className="h-6 w-6 text-primary" />
              <h3 className="mt-4 text-base font-semibold">{title}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const plans = [
  { name: "Free", price: "0", popular: false, features: ["1 rede social", "10 postagens/mês", "Analytics básico", "Suporte por email"] },
  { name: "Starter", price: "99", popular: true, features: ["5 redes sociais", "Postagens ilimitadas", "Anúncios Meta + TikTok", "Analytics avançado", "Otimização com IA"] },
  { name: "Professional", price: "299", popular: false, features: ["Redes ilimitadas", "Multi-usuário", "API + Webhooks", "IA Claude dedicada", "Suporte prioritário 24/7"] },
];

function Pricing() {
  return (
    <section id="preços" className="border-t border-border py-24">
      <Container>
        <SectionHeading eyebrow="Preços" title="Planos simples, sem surpresas" subtitle="Comece grátis. Evolua quando precisar." />
        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((p) => (
            <div key={p.name} className={cn(
              "relative rounded-2xl border bg-card p-8",
              p.popular ? "border-primary shadow-xl shadow-primary/10" : "border-border",
            )}>
              {p.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-primary px-3 py-1 text-xs font-medium text-primary-foreground">Mais popular</div>
              )}
              <div className="text-sm font-medium text-muted-foreground">{p.name}</div>
              <div className="mt-4 flex items-baseline gap-1">
                <span className="text-5xl font-semibold tracking-tight">R$ {p.price}</span>
                <span className="text-sm text-muted-foreground">/mês</span>
              </div>
              <Button className="mt-6 w-full" variant={p.popular ? "default" : "outline"}>
                {p.name === "Free" ? "Começar Grátis" : "Assinar"}
              </Button>
              <ul className="mt-8 space-y-3">
                {p.features.map((f) => (
                  <li key={f} className="flex items-center gap-2 text-sm">
                    <Check className="h-4 w-4 text-primary" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const testimonials = [
  { name: "Marina Costa", company: "Studio Norte", quote: "Cortei 80% do tempo gasto gerenciando campanhas. ROAS subiu de 2x para 5x em 2 meses." },
  { name: "Rafael Mendes", company: "Clube Café", quote: "A automação de postagens é simplesmente perfeita. Parece mágica." },
  { name: "Juliana Reis", company: "Atelier Bloom", quote: "Finalmente um painel que entende ads e conteúdo no mesmo lugar." },
];

function Testimonials() {
  return (
    <section className="border-t border-border py-24">
      <Container>
        <SectionHeading eyebrow="Clientes" title="Times que já automatizaram" />
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {testimonials.map((t) => (
            <div key={t.name} className="rounded-2xl border border-border bg-card p-6">
              <div className="flex gap-0.5 text-primary">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="h-4 w-4 fill-current" />
                ))}
              </div>
              <p className="mt-4 text-sm leading-relaxed">"{t.quote}"</p>
              <div className="mt-6 flex items-center gap-3">
                <div className="grid h-10 w-10 place-items-center rounded-full bg-gradient-to-br from-primary to-cyan-400 text-sm font-semibold text-primary-foreground">
                  {t.name.split(" ").map((n) => n[0]).join("")}
                </div>
                <div>
                  <div className="text-sm font-medium">{t.name}</div>
                  <div className="text-xs text-muted-foreground">{t.company}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function CTA() {
  return (
    <section className="border-t border-border py-24">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-border bg-card p-12 text-center md:p-20">
          <div className="absolute inset-0 -z-10 bg-gradient-to-br from-primary/15 via-transparent to-cyan-400/10" />
          <h2 className="mx-auto max-w-2xl text-4xl font-semibold tracking-tight md:text-5xl">
            Pronto para automatizar?
          </h2>
          <p className="mx-auto mt-4 max-w-md text-muted-foreground">
            Comece em menos de 2 minutos. Sem cartão de crédito.
          </p>
          <Button size="lg" className="mt-8 h-12 px-8">Começar Grátis <ArrowRight className="h-4 w-4" /></Button>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-border py-12">
      <Container className="flex flex-col items-center justify-between gap-6 md:flex-row">
        <div className="flex items-center gap-2">
          <div className="grid h-7 w-7 place-items-center rounded-md bg-primary text-primary-foreground">
            <Sparkles className="h-3.5 w-3.5" />
          </div>
          <span className="font-semibold">Social</span>
          <span className="ml-2 text-xs text-muted-foreground">© 2026</span>
        </div>
        <nav className="flex gap-6 text-sm text-muted-foreground">
          <a href="#" className="hover:text-foreground">Sobre</a>
          <a href="#preços" className="hover:text-foreground">Preços</a>
          <a href="#" className="hover:text-foreground">Docs</a>
          <a href="#" className="hover:text-foreground">Status</a>
        </nav>
        <div className="flex gap-3 text-muted-foreground">
          <a href="#" aria-label="Instagram" className="hover:text-foreground"><Instagram className="h-4 w-4" /></a>
          <a href="#" aria-label="Twitter" className="hover:text-foreground"><Twitter className="h-4 w-4" /></a>
          <a href="#" aria-label="LinkedIn" className="hover:text-foreground"><Linkedin className="h-4 w-4" /></a>
        </div>
      </Container>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-medium uppercase tracking-widest text-primary">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-semibold tracking-tight md:text-4xl">{title}</h2>
      {subtitle && <p className="mt-3 text-muted-foreground">{subtitle}</p>}
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
