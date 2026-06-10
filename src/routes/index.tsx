import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState, useRef } from "react";
import {
  Moon, Sun, Calendar, Bot, DollarSign, BarChart3, Brain, Bell,
  Layers, Zap, LineChart, Sparkles, Check, Star, Instagram, Twitter, Linkedin,
  ArrowRight, ChevronLeft, ChevronRight, ChevronDown, ChevronUp, Laptop, Smartphone,
  MessageCircle, Send, Heart, Play
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Social — Sua presença nas redes, centralizada" },
      { name: "description", content: "Gerencie múltiplas contas, automatize postagens e otimize anúncios em uma única plataforma inspirada em redes sociais." },
      { property: "og:title", content: "Social — Sua presença nas redes, centralizada" },
      { property: "og:description", content: "Automação de postagens e gestão de Meta Ads + TikTok Ads em um só lugar com o design do Instagram." },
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

function Counter({ value, suffix = "", decimals = 0 }: { value: number; suffix?: string; decimals?: number }) {
  const [count, setCount] = useState(0);
  const elementRef = useRef<HTMLDivElement>(null);
  const hasAnimated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && !hasAnimated.current) {
          hasAnimated.current = true;
          let start = 0;
          const duration = 1200;
          const stepTime = 30;
          const steps = duration / stepTime;
          const increment = value / steps;
          const timer = setInterval(() => {
            start += increment;
            if (start >= value) {
              setCount(value);
              clearInterval(timer);
            } else {
              setCount(start);
            }
          }, stepTime);
        }
      },
      { threshold: 0.1 }
    );

    if (elementRef.current) {
      observer.observe(elementRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={elementRef} className="inline-block">
      {count.toFixed(decimals)}
      {suffix}
    </div>
  );
}

function Header() {
  const { dark, toggle } = useTheme();
  return (
    <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-xl transition-colors duration-300">
      <Container className="flex h-16 items-center justify-between">
        <a href="#" className="flex items-center gap-2">
          <div className="grid h-9 w-9 place-items-center rounded-xl bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange text-white shadow-md glow-insta">
            <Sparkles className="h-4.5 w-4.5" />
          </div>
          <span className="text-xl font-black tracking-tight bg-gradient-to-r from-insta-purple via-insta-pink to-insta-orange bg-clip-text text-transparent">
            Social
          </span>
        </a>
        
        <nav className="hidden items-center gap-8 md:flex font-semibold">
          {[
            { n: "Recursos", h: "#recursos" },
            { n: "Preços", h: "#precos" },
            { n: "Blog", h: "#blog" },
            { n: "Docs", h: "#docs" }
          ].map((l) => (
            <a key={l.n} href={l.h} className="text-sm text-muted-foreground transition-colors hover:text-insta-pink">
              {l.n}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <button 
            onClick={toggle} 
            aria-label="Alternar tema" 
            className="grid h-9 w-9 place-items-center rounded-xl border border-border text-muted-foreground transition-all hover:bg-muted hover:text-foreground hover:scale-105"
          >
            {dark ? <Sun className="h-4.5 w-4.5 text-insta-orange animate-spin-slow" /> : <Moon className="h-4.5 w-4.5 text-insta-purple" />}
          </button>
          
          <Button variant="ghost" size="sm" className="hidden sm:inline-flex font-semibold text-muted-foreground hover:text-foreground hover:bg-muted/50 rounded-xl">
            Fazer Login
          </Button>
          
          <Button asChild size="sm" className="bg-gradient-to-r from-insta-pink to-insta-orange hover:from-insta-purple hover:to-insta-pink text-white font-semibold shadow-md rounded-xl hover:scale-105 transition-all duration-350 px-5">
            <a href="https://app.social.runtime.ia.br">Começar Grátis</a>
          </Button>
        </div>
      </Container>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden py-24 md:py-36 bg-gradient-flow text-white transition-colors duration-300">
      {/* Background blobs decorativos */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-[10%] left-[5%] h-72 w-72 rounded-full bg-white/10 blur-3xl animate-blob-1" />
        <div className="absolute bottom-[10%] right-[10%] h-96 w-96 rounded-full bg-[#833AB4]/20 blur-3xl animate-blob-2" />
        <div className="absolute top-[40%] right-[20%] h-80 w-80 rounded-full bg-[#FCAF45]/15 blur-3xl animate-blob-1" />
        {/* Pattern de grid sutil */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_1px_1px,_rgba(255,255,255,0.08)_1px,_transparent_0)] [background-size:32px_32px]" />
      </div>

      <Container className="relative z-10 flex flex-col items-center">
        {/* Badge superior */}
        <div className="mb-8 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1.5 text-xs font-semibold text-white/90 backdrop-blur shadow-sm animate-pulse">
          <span className="h-2 w-2 rounded-full bg-insta-orange" />
          Novo: Otimização automática com Inteligência Artificial
        </div>

        {/* Título Principal */}
        <h1 className="mx-auto max-w-4xl text-center text-4xl font-extrabold tracking-tight md:text-6xl lg:text-7xl leading-tight">
          Sua presença nas redes,{" "}
          <span className="bg-gradient-to-r from-white via-white to-insta-orange bg-clip-text text-transparent drop-shadow-md">
            centralizada.
          </span>
        </h1>

        {/* Subtítulo */}
        <p className="mx-auto mt-6 max-w-2xl text-center text-lg md:text-xl text-white/80 font-medium">
          Gerencie múltiplas contas, automatize postagens e otimize anúncios em uma única plataforma. Sem complexidade. Sem perder tempo.
        </p>

        {/* Botões CTA */}
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Button asChild size="lg" className="h-14 px-8 rounded-2xl bg-white text-insta-purple hover:bg-insta-orange hover:text-white font-bold shadow-xl transition-all duration-300 hover:scale-105">
            <a href="https://app.social.runtime.ia.br">
              Começar Grátis <ArrowRight className="ml-2 h-5 w-5 inline-block" />
            </a>
          </Button>
          <Button asChild size="lg" variant="outline" className="h-14 px-8 rounded-2xl border-2 border-white/80 bg-transparent text-white hover:bg-white/10 hover:border-white font-bold transition-all duration-300 hover:scale-105">
            <a href="https://app.social.runtime.ia.br">Ver Demo</a>
          </Button>
        </div>

        {/* Mockup do Telefone Celular e Badges Flutuantes */}
        <div className="relative mx-auto mt-16 max-w-sm px-4 md:mt-24 perspective-phone">
          {/* Sombra de perspectiva */}
          <div className="absolute -inset-4 rounded-[40px] bg-black/30 blur-2xl transform rotate-x-12 rotate-y-6" />
          
          {/* Moldura do iPhone */}
          <div className="relative border-8 border-slate-900 bg-slate-950 rounded-[48px] shadow-2xl p-3 aspect-[9/19] w-full max-w-[320px] mx-auto transition-transform duration-500 hover:rotate-y-12">
            {/* Dynamic Island */}
            <div className="absolute top-4 left-1/2 -translate-x-1/2 h-5 w-24 rounded-full bg-black z-30 flex items-center justify-between px-2">
              <div className="h-1.5 w-1.5 rounded-full bg-slate-800" />
              <div className="h-1.5 w-1.5 rounded-full bg-blue-900" />
            </div>

            {/* Tela Interna */}
            <div className="relative h-full w-full rounded-[38px] bg-black text-white overflow-hidden p-4 flex flex-col justify-between select-none">
              
              {/* Status Bar */}
              <div className="flex justify-between items-center text-[10px] font-semibold px-2 mb-2 text-slate-400">
                <span>09:41</span>
                <div className="flex items-center gap-1">
                  <span className="w-2.5 h-1.5 bg-slate-400 rounded-xs inline-block" />
                  <span className="w-3.5 h-2 bg-slate-400 rounded-xs inline-block" />
                </div>
              </div>
              
              {/* App View */}
              <div className="flex-1 flex flex-col gap-3 text-left">
                {/* Header do Mockup */}
                <div className="flex items-center justify-between border-b border-white/5 pb-2">
                  <span className="text-[11px] font-black tracking-tight bg-gradient-to-r from-insta-pink to-insta-orange bg-clip-text text-transparent">Social Manager</span>
                  <div className="h-5 w-5 rounded-full bg-slate-800 flex items-center justify-center text-[9px] font-bold">SL</div>
                </div>

                {/* Métricas rápidas */}
                <div className="grid grid-cols-2 gap-2">
                  <div className="bg-slate-900/60 p-2 rounded-xl border border-white/5">
                    <div className="text-[8px] text-slate-400">Alcance total</div>
                    <div className="text-xs font-bold text-white mt-0.5">248.3K</div>
                    <span className="text-[8px] text-emerald-400 font-bold">+12.4%</span>
                  </div>
                  <div className="bg-slate-900/60 p-2 rounded-xl border border-white/5">
                    <div className="text-[8px] text-slate-400">ROAS Médio</div>
                    <div className="text-xs font-bold text-white mt-0.5">4.2x</div>
                    <span className="text-[8px] text-emerald-400 font-bold">+0.8x</span>
                  </div>
                </div>

                {/* Post Preview estilo Instagram */}
                <div className="bg-slate-900/40 rounded-xl border border-white/5 overflow-hidden flex flex-col">
                  <div className="flex items-center justify-between p-2 border-b border-white/5">
                    <div className="flex items-center gap-1.5">
                      <div className="h-4 w-4 rounded-full bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange p-0.5">
                        <div className="w-full h-full bg-black rounded-full" />
                      </div>
                      <span className="text-[8px] font-bold">social.app</span>
                    </div>
                    <span className="text-[7px] text-slate-400">Patrocinado</span>
                  </div>
                  
                  {/* Foto do Post Mockup */}
                  <div className="relative h-28 bg-gradient-to-br from-[#833AB4] to-[#FD1D1D] flex items-center justify-center">
                    <Sparkles className="h-8 w-8 text-white/50 animate-pulse" />
                    <div className="absolute bottom-2 left-2 bg-black/60 px-1.5 py-0.5 rounded text-[8px] text-white flex items-center gap-1 font-bold">
                      <Play className="h-2 w-2 fill-current" /> Reels
                    </div>
                  </div>
                  
                  {/* Footer Post Mockup */}
                  <div className="p-2 flex flex-col gap-1">
                    <div className="flex justify-between items-center">
                      <div className="flex gap-2">
                        <Heart className="h-3 w-3 text-insta-pink fill-current" />
                        <MessageCircle className="h-3 w-3 text-slate-400" />
                        <Send className="h-3 w-3 text-slate-400" />
                      </div>
                      <div className="text-[8px] text-slate-400 font-semibold">1,248 visualizações</div>
                    </div>
                    <div className="text-[8px] text-slate-300 font-medium">
                      <span className="font-bold text-white mr-1">social.app</span>
                      Centralize tudo com a nossa IA! ✨
                    </div>
                  </div>
                </div>

                {/* Status Canais */}
                <div className="bg-slate-900/60 p-2.5 rounded-xl border border-white/5 flex justify-between items-center">
                  <span className="text-[8px] text-slate-400">Integração Ativa:</span>
                  <div className="flex gap-1.5">
                    <div className="h-4.5 w-4.5 rounded-full bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange flex items-center justify-center">
                      <Instagram className="h-2.5 w-2.5 text-white" />
                    </div>
                    <div className="h-4.5 w-4.5 rounded-full bg-blue-600 flex items-center justify-center font-bold text-[9px]">f</div>
                    <div className="h-4.5 w-4.5 rounded-full bg-black border border-white/10 flex items-center justify-center font-bold text-[9px]">d</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Badges Flutuantes */}
          <div className="absolute -top-4 -left-12 bg-white dark:bg-[#121212] border border-border/80 px-3 py-2 rounded-2xl flex items-center gap-2 shadow-lg animate-float-slow text-black dark:text-white text-xs font-bold transition-all duration-300 hover:scale-105">
            <div className="h-6 w-6 rounded-full bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange p-0.5 text-white flex items-center justify-center">
              <Instagram className="h-3.5 w-3.5" />
            </div>
            <span>Instagram</span>
          </div>

          <div className="absolute top-1/3 -right-16 bg-white dark:bg-[#121212] border border-border/80 px-3 py-2 rounded-2xl flex items-center gap-2 shadow-lg animate-float-medium text-black dark:text-white text-xs font-bold transition-all duration-300 hover:scale-105">
            <div className="h-6 w-6 rounded-full bg-black text-white flex items-center justify-center font-black text-[10px] border border-white/10">
              d
            </div>
            <span>TikTok</span>
          </div>

          <div className="absolute bottom-12 -left-16 bg-white dark:bg-[#121212] border border-border/80 px-3 py-2 rounded-2xl flex items-center gap-2 shadow-lg animate-float-fast text-black dark:text-white text-xs font-bold transition-all duration-300 hover:scale-105">
            <div className="h-6 w-6 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-xs">
              f
            </div>
            <span>Facebook</span>
          </div>
        </div>
      </Container>
    </section>
  );
}

const painPoints = [
  { 
    title: "Múltiplas Abas Abertas", 
    desc: "Buffer, Meta Ads Manager, TikTok... tudo separado.",
    icon: "😫", 
    solTitle: "Centralizar Tudo",
    solDesc: "Um único lugar para gerenciar tudo.",
    gradient: "from-insta-pink/10 to-insta-red/5 dark:from-insta-pink/15 dark:to-insta-red/5",
    border: "border-insta-pink/20"
  },
  { 
    title: "Postagens Manuais", 
    desc: "Lembrar de postar no horário certo é sempre um stress.",
    icon: "😤", 
    solTitle: "Auto-Posting",
    solDesc: "Publique automaticamente enquanto você dorme.",
    gradient: "from-insta-purple/10 to-insta-pink/5 dark:from-insta-purple/15 dark:to-insta-pink/5",
    border: "border-insta-purple/20"
  },
  { 
    title: "Sem Visão Unificada", 
    desc: "Qual post rendeu mais? Onde está o resultado real?",
    icon: "📊", 
    solTitle: "Analytics Real-time",
    solDesc: "Dashboard unificado com tudo que importa.",
    gradient: "from-insta-orange/15 to-insta-red/5 dark:from-insta-orange/20 dark:to-insta-red/5",
    border: "border-insta-orange/30"
  },
  { 
    title: "Anúncios com Baixo ROAS", 
    desc: "Campanhas custando caro e trazendo pouco resultado.",
    icon: "💰", 
    solTitle: "IA Otimizando",
    solDesc: "Sistema autônomo que toma decisões por você.",
    gradient: "from-insta-pink/15 to-insta-purple/15 dark:from-insta-pink/20 dark:to-insta-purple/20",
    border: "border-insta-pink/30"
  },
];

function PainPoints() {
  return (
    <section className="py-24 bg-insta-gray dark:bg-[#070707] transition-colors duration-300">
      <Container>
        <SectionHeading 
          eyebrow="O que você enfrenta todo dia" 
          title="Do Caos à Automação Completa" 
          subtitle="Chega de perder tempo com tarefas repetitivas e ferramentas desconectadas." 
        />
        
        <div className="mt-16 grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          {painPoints.map((p) => (
            <div 
              key={p.title} 
              className={cn(
                "group relative rounded-3xl border p-6 bg-background transition-all duration-350 hover:shadow-xl hover:-translate-y-2 flex flex-col justify-between overflow-hidden",
                p.border
              )}
            >
              {/* Efeito de hover gradiente no background do card */}
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-350 -z-10", p.gradient)} />
              
              <div>
                {/* Emoji gigante com animação */}
                <div className="text-4xl mb-4 group-hover:scale-125 transition-transform duration-300 inline-block">{p.icon}</div>
                
                <h3 className="text-sm font-semibold text-muted-foreground line-through decoration-insta-red decoration-2">{p.title}</h3>
                <p className="mt-1 text-sm text-muted-foreground leading-relaxed">{p.desc}</p>
              </div>

              <div className="mt-6 pt-4 border-t border-border/60">
                <span className="text-xs font-extrabold uppercase tracking-wider text-insta-green flex items-center gap-1.5">
                  <Check className="h-4 w-4 stroke-[3px]" /> Solução
                </span>
                <h4 className="mt-1 text-base font-bold text-foreground">{p.solTitle}</h4>
                <p className="text-xs text-muted-foreground mt-0.5">{p.solDesc}</p>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

const features = [
  { 
    icon: Calendar, 
    title: "Agendamento Inteligente", 
    desc: "Planeje semanas de conteúdo em minutos. Agende posts e Reels para os horários de maior engajamento.",
    gradient: "from-insta-purple via-insta-pink to-insta-red",
    anim: "group-hover:rotate-12"
  },
  { 
    icon: Bot, 
    title: "Auto-Posting 24/7", 
    desc: "Deixe a máquina trabalhar. Publicações agendadas e postadas automaticamente sem que você precise se preocupar.",
    gradient: "from-insta-red to-insta-orange",
    anim: "group-hover:scale-110"
  },
  { 
    icon: DollarSign, 
    title: "Gerenciador de Ads", 
    desc: "Centralize o gerenciamento do Meta Ads e TikTok Ads em uma interface limpa. Acompanhe orçamentos facilmente.",
    gradient: "from-insta-pink to-insta-purple",
    anim: "group-hover:translate-y-[-4px]"
  },
  { 
    icon: BarChart3, 
    title: "Analytics Unificado", 
    desc: "Acompanhe alcance, impressões, cliques e conversões de todas as redes unificadas em gráficos dinâmicos.",
    gradient: "from-insta-orange via-insta-pink to-insta-purple",
    anim: "group-hover:scale-y-110"
  },
  { 
    icon: Brain, 
    title: "Inteligência Artificial", 
    desc: "Análise profunda de dados por IA para otimizar seus anúncios e sugerir copys altamente persuasivas.",
    gradient: "from-insta-purple to-insta-orange",
    anim: "group-hover:animate-pulse"
  },
  { 
    icon: Bell, 
    title: "Notificações de Performance", 
    desc: "Seja notificado via Telegram ou Slack apenas quando campanhas sofrerem desvios ou alcançarem recordes.",
    gradient: "from-insta-red to-insta-pink",
    anim: "group-hover:rotate-[-12deg]"
  },
];

function Features() {
  return (
    <section id="recursos" className="py-24 bg-background transition-colors duration-300">
      <Container>
        <SectionHeading 
          eyebrow="O que você pode fazer no Social" 
          title="Recursos Feitos para Times de Performance" 
          subtitle="Uma interface familiar com ferramentas poderosas para dominar o algoritmo." 
        />

        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
          {features.map((f) => (
            <div 
              key={f.title} 
              className="group bg-background border border-border rounded-3xl overflow-hidden shadow-sm hover:shadow-xl hover:border-insta-pink/30 transition-all duration-300 flex flex-col text-left"
            >
              {/* Feature Card Header (Instagram Post Style) */}
              <div className="flex items-center justify-between p-4 border-b border-border bg-muted/20">
                <div className="flex items-center gap-2">
                  <div className="h-7 w-7 rounded-full bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange p-0.5">
                    <div className="w-full h-full bg-background rounded-full flex items-center justify-center">
                      <span className="text-[10px] font-black text-insta-pink">S</span>
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-foreground">social.app</div>
                    <div className="text-[9px] text-muted-foreground">Original</div>
                  </div>
                </div>
                <div className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                  <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground/40" />
                </div>
              </div>

              {/* Graphic/Visual Area */}
              <div className={cn("relative aspect-video bg-gradient-to-br flex items-center justify-center overflow-hidden p-6", f.gradient)}>
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[2px]" />
                <f.icon className={cn("h-16 w-16 text-white drop-shadow-lg transition-transform duration-300 z-10", f.anim)} />
                <div className="absolute bottom-2 right-2 rounded-lg bg-black/40 px-2 py-1 text-[10px] font-semibold text-white/90">
                  Slide 1/1
                </div>
              </div>

              {/* Interaction Bar */}
              <div className="flex justify-between items-center px-4 py-3 border-b border-border/60">
                <div className="flex gap-3">
                  <Heart className="h-4.5 w-4.5 text-insta-pink fill-current cursor-pointer hover:scale-110 transition-transform" />
                  <MessageCircle className="h-4.5 w-4.5 text-muted-foreground hover:text-foreground cursor-pointer hover:scale-110 transition-transform" />
                  <Send className="h-4.5 w-4.5 text-muted-foreground hover:text-foreground cursor-pointer hover:scale-110 transition-transform" />
                </div>
                <div className="h-1.5 w-1.5 rounded-full bg-insta-pink" />
              </div>

              {/* Caption Area */}
              <div className="p-4 pt-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-sm text-foreground">
                    <span className="font-extrabold mr-1.5">social.app</span>
                    <span className="font-bold text-insta-pink mr-1.5">{f.title}</span>
                    <span className="text-muted-foreground">{f.desc}</span>
                  </p>
                </div>
                
                <div className="mt-4 text-[10px] text-muted-foreground uppercase tracking-wider font-semibold">
                  Visualizar todos os comentários
                </div>
              </div>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

function LivePreview() {
  return (
    <section className="py-24 bg-insta-gray dark:bg-[#070707] transition-colors duration-300 border-t border-border">
      <Container>
        <SectionHeading 
          eyebrow="Painel de Controle" 
          title="Veja o Social em Ação" 
          subtitle="Gerencie campanhas de anúncios e feeds sociais com velocidade e controle cirúrgico." 
        />

        {/* Laptop Mockup Wrapper */}
        <div className="perspective-laptop relative mx-auto mt-16 max-w-4xl select-none">
          {/* Sombra realista do Laptop */}
          <div className="absolute -inset-4 rounded-3xl bg-black/20 dark:bg-black/50 blur-2xl transform rotate-x-6 scale-95" />
          
          {/* MacBook Screen border */}
          <div className="relative border-8 border-slate-900 bg-slate-950 rounded-t-[28px] shadow-2xl overflow-hidden aspect-[16/10] w-full">
            {/* Screen Inner Glass */}
            <div className="h-full w-full bg-[#0a0a0a] text-white flex flex-col">
              
              {/* Browser Header */}
              <div className="flex items-center justify-between border-b border-white/5 bg-slate-900/60 px-4 py-2">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-red-500/80" />
                  <span className="h-2 w-2 rounded-full bg-yellow-500/80" />
                  <span className="h-2 w-2 rounded-full bg-green-500/80" />
                </div>
                <div className="text-[10px] text-slate-400 font-bold bg-black/35 px-8 py-0.5 rounded-full">
                  app.social.io/dashboard
                </div>
                <div className="w-12" />
              </div>

              {/* Dashboard Internal Frame */}
              <div className="flex-1 flex overflow-hidden">
                {/* Sidebar */}
                <aside className="w-1/4 border-r border-white/5 bg-[#0e0e0e] p-4 flex flex-col justify-between hidden sm:flex">
                  <div className="space-y-5 text-left">
                    {/* logo inside mockup */}
                    <div className="flex items-center gap-1.5">
                      <div className="h-5 w-5 rounded-lg bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange flex items-center justify-center shadow-md">
                        <Sparkles className="h-2.5 w-2.5 text-white" />
                      </div>
                      <span className="font-extrabold text-[12px] bg-gradient-to-r from-insta-pink to-insta-orange bg-clip-text text-transparent">Social</span>
                    </div>

                    {/* Nav Links */}
                    <nav className="space-y-1">
                      {[
                        { n: "Dashboard", i: BarChart3, act: true },
                        { n: "Calendário", i: Calendar },
                        { n: "Gerenciar Ads", i: DollarSign },
                        { n: "IA Assistente", i: Brain },
                        { n: "Notificações", i: Bell }
                      ].map((item) => (
                        <div 
                          key={item.n} 
                          className={cn(
                            "flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-[10px] font-bold transition-all cursor-pointer",
                            item.act ? "bg-white/10 text-white shadow-sm" : "text-slate-400 hover:bg-white/5 hover:text-white"
                          )}
                        >
                          <item.i className={cn("h-3.5 w-3.5", item.act ? "text-insta-pink" : "text-slate-400")} />
                          <span>{item.n}</span>
                        </div>
                      ))}
                    </nav>
                  </div>
                  <div className="text-[9px] text-slate-600 font-bold">© 2026 Social Ltd.</div>
                </aside>

                {/* Dashboard Stats & Charts Area */}
                <main className="flex-1 p-5 overflow-y-auto space-y-4 text-left">
                  {/* Dashboard Header Inside */}
                  <div className="flex items-center justify-between">
                    <div>
                      <h2 className="text-xs text-slate-400 font-semibold">Geral de Hoje</h2>
                      <h1 className="text-sm font-extrabold text-white mt-0.5">Visão unificada das campanhas</h1>
                    </div>
                    <div className="flex items-center gap-2 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-2 py-0.5 rounded-full text-[9px] font-bold">
                      <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" /> IA Otimizando
                    </div>
                  </div>

                  {/* Stat cards inside dashboard mockup */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { l: "Alcance", v: "248.3K", d: "+12.4%", dc: "text-emerald-400" },
                      { l: "Engajamento", v: "8.92%", d: "+3.1%", dc: "text-emerald-400" },
                      { l: "ROAS Médio", v: "4.2x", d: "+0.8x", dc: "text-emerald-400" }
                    ].map((s) => (
                      <div key={s.l} className="bg-slate-900/60 p-3 rounded-xl border border-white/5 flex flex-col justify-between shadow-sm">
                        <span className="text-[9px] text-slate-400 font-medium">{s.l}</span>
                        <span className="text-sm font-extrabold text-white mt-1">{s.v}</span>
                        <span className={cn("text-[8px] font-bold mt-1", s.dc)}>{s.d} este mês</span>
                      </div>
                    ))}
                  </div>

                  {/* Live charts */}
                  <div className="bg-slate-900/60 p-4 rounded-xl border border-white/5">
                    <div className="flex justify-between items-center mb-3">
                      <span className="text-[9px] text-slate-400 font-bold">Cliques e Conversões Diárias</span>
                      <span className="text-[8px] text-slate-500 font-bold">Semana Corrente</span>
                    </div>
                    <div className="h-28 flex items-end justify-between gap-1 border-b border-white/5 pb-1 select-none">
                      {[30, 42, 60, 48, 70, 90, 82, 100, 120, 110, 130, 145].map((h, idx) => (
                        <div key={idx} className="flex-1 flex flex-col items-center">
                          <div 
                            className="w-full rounded-t-sm bg-gradient-to-t from-insta-purple via-insta-pink to-insta-orange opacity-80 hover:opacity-100 transition-opacity duration-300"
                            style={{ height: `${(h / 160) * 100}%` }}
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </main>
              </div>

            </div>
          </div>

          {/* Laptop keyboard bottom */}
          <div className="relative mx-auto h-3 w-[103%] bg-slate-800 rounded-b-xl shadow-2xl -mt-0.5 z-10 border-t border-slate-700" />
          <div className="mx-auto w-[25%] h-2.5 bg-slate-900 rounded-b-lg -mt-1 shadow-lg" />

          {/* Badges Flutuantes extras */}
          <div className="absolute top-1/2 -right-12 bg-gradient-to-tr from-insta-pink to-insta-orange text-white border border-white/10 px-3 py-1.5 rounded-2xl shadow-xl animate-float-slow text-xs font-bold z-20">
            ⭐ ROAS +4.2x
          </div>
          <div className="absolute bottom-6 -left-8 bg-white dark:bg-[#121212] border border-border px-3 py-1.5 rounded-2xl shadow-xl animate-float-medium text-xs font-bold text-foreground z-20 flex items-center gap-1.5">
            <Check className="h-3.5 w-3.5 text-insta-green stroke-[3px]" /> IA Ativa
          </div>
        </div>
      </Container>
    </section>
  );
}

const plans = [
  { 
    name: "Free", 
    price: "0", 
    recommended: false, 
    desc: "Para criadores iniciantes e testar a plataforma.",
    features: [
      { f: "1 rede social conectada", ok: true },
      { f: "10 agendamentos mensais", ok: true },
      { f: "Analytics básico (7 dias)", ok: true },
      { f: "Auto-posting", ok: false },
      { f: "Gerenciador de Anúncios", ok: false },
      { f: "Otimização com Inteligência Artificial", ok: false }
    ],
    border: "border-border",
    btnText: "Começar Grátis",
    btnVariant: "outline" as const
  },
  { 
    name: "Starter", 
    price: "99", 
    recommended: false, 
    desc: "Perfeito para negócios locais e micro-empresas.",
    features: [
      { f: "3 redes sociais conectadas", ok: true },
      { f: "Agendamentos ilimitados", ok: true },
      { f: "Auto-posting ativo", ok: true },
      { f: "Gerenciador de Anúncios integrado", ok: true },
      { f: "IA de otimização básica", ok: true },
      { f: "Relatórios de performance por e-mail", ok: false }
    ],
    border: "border-insta-pink/40",
    btnText: "Começar Teste Grátis",
    btnVariant: "default" as const
  },
  { 
    name: "Professional", 
    price: "299", 
    recommended: true, 
    desc: "A escolha favorita de agências e marcas em crescimento.",
    features: [
      { f: "10 redes sociais conectadas", ok: true },
      { f: "Agendamentos ilimitados", ok: true },
      { f: "Auto-posting ativo", ok: true },
      { f: "Gerenciador de Anúncios avançado", ok: true },
      { f: "IA Claude 3.5 completa integrada", ok: true },
      { f: "Relatórios analíticos exportáveis", ok: true }
    ],
    border: "border-transparent",
    btnText: "Iniciar Teste Recomendado",
    btnVariant: "default" as const
  },
];

function Pricing() {
  const [showComparison, setShowComparison] = useState(false);

  return (
    <section id="precos" className="py-24 bg-background transition-colors duration-300 border-t border-border">
      <Container>
        <SectionHeading 
          eyebrow="Planos para Todo Tamanho" 
          title="Planos Transparentes e Sem Complicação" 
          subtitle="Escolha o plano ideal e mude de ideia a qualquer momento. Experimente grátis." 
        />

        <div className="mt-16 grid gap-8 lg:grid-cols-3 items-stretch">
          {plans.map((p) => (
            <div 
              key={p.name} 
              className={cn(
                "relative rounded-[32px] border bg-background p-8 flex flex-col justify-between transition-all duration-350 overflow-hidden",
                p.border,
                p.recommended ? "scale-105 shadow-2xl bg-gradient-to-b from-[#121212] to-black text-white dark:from-[#0f0f0f] dark:to-black glow-insta-strong border-insta-pink" : "hover:border-insta-pink hover:-translate-y-1 hover:shadow-lg text-foreground"
              )}
            >
              {/* Recomendado Badge */}
              {p.recommended && (
                <div className="absolute -top-1 right-6 bg-gradient-to-r from-insta-pink to-insta-orange px-4 py-1.5 rounded-b-xl text-[10px] font-black uppercase tracking-widest text-white shadow-md">
                  Recomendado
                </div>
              )}

              <div>
                <div className="text-xs font-black uppercase tracking-widest text-insta-pink">{p.name}</div>
                <p className={cn("text-xs mt-2 font-medium", p.recommended ? "text-slate-400" : "text-muted-foreground")}>
                  {p.desc}
                </p>

                <div className="mt-6 flex items-baseline gap-1">
                  <span className={cn("text-5xl font-black tracking-tight", p.recommended ? "text-white" : "text-foreground")}>
                    R$ {p.price}
                  </span>
                  <span className={cn("text-sm font-semibold", p.recommended ? "text-slate-400" : "text-muted-foreground")}>/mês</span>
                </div>

                <div className="mt-8 space-y-4">
                  {p.features.map((f, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-sm font-medium">
                      {f.ok ? (
                        <Check className="h-5 w-5 text-insta-green stroke-[3px] shrink-0" />
                      ) : (
                        <span className="text-insta-red font-black text-sm shrink-0 w-5 text-center">✕</span>
                      )}
                      <span className={p.recommended ? (f.ok ? "text-slate-200" : "text-slate-500 line-through") : (f.ok ? "text-foreground" : "text-muted-foreground/60 line-through")}>
                        {f.f}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="mt-8">
                {p.recommended ? (
                  <Button asChild className="w-full h-12 rounded-xl bg-gradient-to-r from-insta-pink to-insta-orange text-white font-extrabold shadow-lg hover:opacity-90 hover:scale-[1.02] transition-transform">
                    <a href="https://app.social.runtime.ia.br">{p.btnText}</a>
                  </Button>
                ) : (
                  <Button 
                    asChild
                    variant={p.btnVariant} 
                    className={cn(
                      "w-full h-12 rounded-xl font-bold hover:scale-[1.02] transition-all",
                      p.name === "Starter" ? "border border-insta-pink text-insta-pink bg-transparent hover:bg-insta-pink/10" : ""
                    )}
                  >
                    <a href="https://app.social.runtime.ia.br">{p.btnText}</a>
                  </Button>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* Accordion da tabela comparativa */}
        <div className="mt-16 text-center">
          <button 
            onClick={() => setShowComparison(!showComparison)}
            className="inline-flex items-center gap-2 px-6 py-3 border border-border rounded-full font-bold text-sm bg-muted/30 hover:bg-muted text-foreground transition-all hover:scale-105"
          >
            {showComparison ? "Ocultar Comparação Completa" : "Ver Comparação de Recursos Completa"}
            {showComparison ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
          </button>

          {showComparison && (
            <div className="mt-8 overflow-hidden rounded-2xl border border-border shadow-md max-w-3xl mx-auto animate-fade-in text-left">
              <table className="w-full border-collapse bg-background text-sm">
                <thead>
                  <tr className="bg-muted/50 border-b border-border">
                    <th className="p-4 font-bold text-foreground">Recurso</th>
                    <th className="p-4 text-center font-bold text-foreground">Free</th>
                    <th className="p-4 text-center font-bold text-foreground">Starter</th>
                    <th className="p-4 text-center font-bold text-foreground text-insta-pink">Professional</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border/60">
                  {[
                    { f: "Contas Conectadas", r: ["1", "3", "10"] },
                    { f: "Agendamento", r: ["10/mês", "Ilimitado", "Ilimitado"] },
                    { f: "Auto-Posting", r: ["✕", "✅", "✅"] },
                    { f: "Meta Ads & TikTok Ads", r: ["✕", "✅", "✅"] },
                    { f: "IA Otimizadora", r: ["✕", "Básica", "Completa"] },
                    { f: "Alertas no Slack/Telegram", r: ["✕", "✕", "✅"] },
                    { f: "Suporte Técnico", r: ["E-mail", "E-mail", "24/7 Prioritário"] },
                  ].map((row, idx) => (
                    <tr key={idx} className="hover:bg-muted/10">
                      <td className="p-4 font-medium text-foreground">{row.f}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.r[0]}</td>
                      <td className="p-4 text-center text-muted-foreground">{row.r[1]}</td>
                      <td className="p-4 text-center text-foreground font-semibold">{row.r[2]}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

const testimonials = [
  {
    name: "João Silva",
    handle: "@ecommerce_br",
    quote: "Aumentei meu alcance em 40% na primeira semana de automações. O gerenciador de anúncios é excelente.",
    gradient: "from-insta-purple via-insta-pink to-insta-red",
    avatar: "JS",
    stars: 5,
    views: "1,520",
    time: "2h"
  },
  {
    name: "Maria Santos",
    handle: "@loja_fashion",
    quote: "Finalmente um lugar só para gerenciar tudo. Postar e analisar anúncios agora é simples e prático.",
    gradient: "from-insta-red to-insta-orange",
    avatar: "MS",
    stars: 5,
    views: "3,892",
    time: "5h"
  },
  {
    name: "Pedro Oliveira",
    handle: "@agencia_sp",
    quote: "A inteligência artificial me economizou mais de duas horas de trabalho por dia. Excelente custo benefício.",
    gradient: "from-insta-pink via-insta-purple to-insta-orange",
    avatar: "PO",
    stars: 5,
    views: "948",
    time: "12h"
  }
];

function Testimonials() {
  const [activeIndex, setActiveIndex] = useState(0);

  const nextSlide = () => {
    setActiveIndex((prev) => (prev + 1) % testimonials.length);
  };

  const prevSlide = () => {
    setActiveIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);
  };

  return (
    <section className="py-24 bg-insta-gray dark:bg-[#070707] transition-colors duration-300 border-t border-border">
      <Container>
        <SectionHeading 
          eyebrow="Quem já está usando" 
          title="Histórias de Sucesso no Instagram" 
          subtitle="Veja depoimentos de quem transformou a sua gestão de redes sociais com o Social." 
        />

        {/* Carousel Container */}
        <div className="relative mt-16 max-w-5xl mx-auto px-4">
          
          {/* Desktop Version: 3 side-by-side Stories */}
          <div className="hidden md:grid md:grid-cols-3 gap-6">
            {testimonials.map((t, idx) => (
              <div 
                key={idx} 
                className="group relative rounded-[32px] overflow-hidden aspect-[9/16] bg-black shadow-xl flex flex-col justify-between p-5 border border-white/10 hover:scale-[1.03] transition-transform duration-300"
              >
                {/* Progress bars inside story */}
                <div className="flex gap-1.5 w-full z-20">
                  <div className="h-1 flex-1 bg-white rounded-full overflow-hidden">
                    <div className="h-full bg-white w-full" />
                  </div>
                  <div className="h-1 flex-1 bg-white/40 rounded-full overflow-hidden">
                    <div className="h-full bg-white w-1/2 animate-pulse" />
                  </div>
                  <div className="h-1 flex-1 bg-white/20 rounded-full" />
                </div>

                {/* Shifting Gradient Background */}
                <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80 group-hover:opacity-90 transition-opacity -z-10", t.gradient)} />
                <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] -z-10" />

                {/* Top User Info */}
                <div className="flex items-center gap-3 mt-3 z-10 text-left">
                  <div className="h-10 w-10 rounded-full story-ring-active p-[2px]">
                    <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-bold text-xs text-white">
                      {t.avatar}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs font-bold text-white flex items-center gap-1.5">
                      {t.name} <span className="h-1 w-1 bg-white/60 rounded-full" /> <span className="text-[10px] text-white/70 font-semibold">{t.time}</span>
                    </div>
                    <div className="text-[10px] text-white/80 font-bold">{t.handle}</div>
                  </div>
                </div>

                {/* Story Quote Context */}
                <div className="my-auto py-8 text-center px-2 z-10">
                  <div className="text-yellow-400 flex justify-center gap-1 mb-4">
                    {Array.from({ length: t.stars }).map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-base font-extrabold text-white leading-relaxed tracking-wide drop-shadow-md">
                    "{t.quote}"
                  </p>
                </div>

                {/* Bottom Story Interaction Bar */}
                <div className="border-t border-white/10 pt-4 flex items-center justify-between z-10 text-[10px] text-white/80 font-semibold">
                  <span className="flex items-center gap-1">
                    👁️ {t.views} visualizações
                  </span>
                  <span className="flex items-center gap-1 bg-white/10 px-2 py-1 rounded-full text-[9px] font-bold">
                    ❤️ Enviar Direct
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Mobile version: Single Story with Slide controls */}
          <div className="md:hidden relative max-w-[290px] mx-auto">
            <div className="relative rounded-[32px] overflow-hidden aspect-[9/16] bg-black shadow-2xl flex flex-col justify-between p-5 border border-white/10">
              
              {/* Progress bars inside story */}
              <div className="flex gap-1.5 w-full z-20">
                {testimonials.map((_, i) => (
                  <div key={i} className="h-1 flex-1 bg-white/20 rounded-full overflow-hidden">
                    <div className={cn("h-full bg-white transition-all duration-300", i < activeIndex ? "w-full" : (i === activeIndex ? "w-1/2 animate-pulse" : "w-0"))} />
                  </div>
                ))}
              </div>

              {/* Shifting Gradient Background */}
              <div className={cn("absolute inset-0 bg-gradient-to-br opacity-80 -z-10", testimonials[activeIndex].gradient)} />
              <div className="absolute inset-0 bg-black/10 backdrop-blur-[1px] -z-10" />

              {/* Top User Info */}
              <div className="flex items-center gap-3 mt-3 z-10 text-left">
                <div className="h-10 w-10 rounded-full story-ring-active p-[2px]">
                  <div className="w-full h-full rounded-full bg-black flex items-center justify-center font-bold text-xs text-white">
                    {testimonials[activeIndex].avatar}
                  </div>
                </div>
                <div>
                  <div className="text-xs font-bold text-white flex items-center gap-1.5">
                    {testimonials[activeIndex].name} <span className="h-1 w-1 bg-white/60 rounded-full" /> <span className="text-[10px] text-white/70 font-semibold">{testimonials[activeIndex].time}</span>
                  </div>
                  <div className="text-[10px] text-white/80 font-bold">{testimonials[activeIndex].handle}</div>
                </div>
              </div>

              {/* Story Quote Context */}
              <div className="my-auto py-8 text-center px-2 z-10">
                <div className="text-yellow-400 flex justify-center gap-1 mb-4">
                  {Array.from({ length: testimonials[activeIndex].stars }).map((_, i) => (
                    <Star key={i} className="h-4 w-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm font-extrabold text-white leading-relaxed tracking-wide drop-shadow-md">
                  "{testimonials[activeIndex].quote}"
                </p>
              </div>

              {/* Bottom Story Interaction Bar */}
              <div className="border-t border-white/10 pt-4 flex items-center justify-between z-10 text-[9px] text-white/85 font-semibold">
                <span className="flex items-center gap-1">
                  👁️ {testimonials[activeIndex].views}
                </span>
                <span className="bg-white/10 px-2 py-1 rounded-full text-[9px] font-bold">
                  ❤️ Direct
                </span>
              </div>
            </div>

            {/* Slider navigation buttons */}
            <button 
              onClick={prevSlide}
              className="absolute top-1/2 -left-12 -translate-y-1/2 bg-white dark:bg-[#121212] border border-border h-9 w-9 rounded-full flex items-center justify-center shadow-md text-foreground hover:scale-105 active:scale-95 transition-transform"
              aria-label="Anterior"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>
            <button 
              onClick={nextSlide}
              className="absolute top-1/2 -right-12 -translate-y-1/2 bg-white dark:bg-[#121212] border border-border h-9 w-9 rounded-full flex items-center justify-center shadow-md text-foreground hover:scale-105 active:scale-95 transition-transform"
              aria-label="Próximo"
            >
              <ChevronRight className="h-5 w-5" />
            </button>
          </div>

        </div>
      </Container>
    </section>
  );
}

function CTA() {
  return (
    <section className="py-24 bg-background transition-colors duration-300 border-t border-border">
      <Container>
        <div className="relative overflow-hidden rounded-[36px] bg-gradient-flow p-12 text-center md:p-24 text-white shadow-2xl glow-insta">
          {/* Blobs flutuantes internos */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <div className="absolute -top-12 -left-12 h-64 w-64 rounded-full bg-white/10 blur-2xl animate-blob-1" />
            <div className="absolute -bottom-12 -right-12 h-64 w-64 rounded-full bg-white/15 blur-2xl animate-blob-2" />
          </div>

          <div className="relative z-10">
            <h2 className="mx-auto max-w-2xl text-3xl font-extrabold tracking-tight md:text-5xl leading-tight">
              Pronto para dominar as redes?
            </h2>
            <p className="mx-auto mt-6 max-w-md text-lg text-white/85 font-semibold">
              Teste o Social gratuitamente por 14 dias. Sem cartão de crédito. Sem surpresas ou taxas ocultas.
            </p>
            
            <Button asChild size="lg" className="mt-8 h-14 px-10 rounded-2xl bg-white text-insta-purple hover:bg-insta-orange hover:text-white font-extrabold shadow-xl hover:scale-105 transition-all duration-300">
              <a href="https://app.social.runtime.ia.br">
                Começar Grátis Agora <ArrowRight className="ml-2 h-5 w-5 inline-block" />
              </a>
            </Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-insta-dark text-white border-t border-white/5 py-16 transition-colors duration-300">
      <Container className="flex flex-col items-center justify-between gap-8 md:flex-row">
        
        {/* Logo and Brand context */}
        <div className="flex flex-col items-center md:items-start gap-3 text-center md:text-left">
          <div className="flex items-center gap-2">
            <div className="grid h-8 w-8 place-items-center rounded-xl bg-gradient-to-tr from-insta-purple via-insta-pink to-insta-orange text-white shadow-md">
              <Sparkles className="h-4 w-4" />
            </div>
            <span className="font-black text-lg bg-gradient-to-r from-insta-pink to-insta-orange bg-clip-text text-transparent">Social</span>
            <span className="text-[10px] bg-white/10 px-2 py-0.5 rounded-full text-slate-400 font-bold">v2.4.0</span>
          </div>
          <p className="text-xs text-slate-500 font-semibold max-w-xs mt-1">
            Automatize publicações e turbine os resultados das suas redes sociais.
          </p>
        </div>

        {/* Footer Navigation */}
        <nav className="flex flex-wrap justify-center gap-x-8 gap-y-3 text-sm font-semibold text-slate-400">
          <a href="#" className="hover:text-insta-pink transition-colors">Social</a>
          <a href="#precos" className="hover:text-insta-pink transition-colors">Planos</a>
          <a href="#recursos" className="hover:text-insta-pink transition-colors">Docs</a>
          <a href="#" className="hover:text-insta-pink transition-colors">Status</a>
          <a href="#" className="hover:text-insta-pink transition-colors">Blog</a>
        </nav>

        {/* Social connections and location info */}
        <div className="flex flex-col items-center md:items-end gap-3 text-center md:text-right">
          <div className="flex gap-4">
            <a href="#" aria-label="Instagram" className="h-8 w-8 rounded-full bg-white/5 hover:bg-gradient-to-tr hover:from-insta-purple hover:to-insta-orange hover:text-white flex items-center justify-center transition-all text-slate-400">
              <Instagram className="h-4 w-4" />
            </a>
            <a href="#" aria-label="Twitter" className="h-8 w-8 rounded-full bg-white/5 hover:bg-blue-400 hover:text-white flex items-center justify-center transition-all text-slate-400">
              <Twitter className="h-4 w-4" />
            </a>
            <a href="#" aria-label="LinkedIn" className="h-8 w-8 rounded-full bg-white/5 hover:bg-blue-600 hover:text-white flex items-center justify-center transition-all text-slate-400">
              <Linkedin className="h-4 w-4" />
            </a>
          </div>
          <div className="text-[11px] text-slate-500 font-semibold">
            © 2026 Social. Feito com ❤️ em SP
          </div>
        </div>
      </Container>
    </footer>
  );
}

function SectionHeading({ eyebrow, title, subtitle }: { eyebrow: string; title: string; subtitle?: string }) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <div className="text-xs font-black uppercase tracking-widest text-insta-pink">{eyebrow}</div>
      <h2 className="mt-3 text-3xl font-extrabold tracking-tight md:text-4xl text-foreground">{title}</h2>
      {subtitle && <p className="mt-3 text-sm md:text-base text-muted-foreground leading-relaxed font-semibold">{subtitle}</p>}
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <Header />
      <main>
        <Hero />
        <PainPoints />
        <Features />
        <LivePreview />
        <Pricing />
        <Testimonials />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
