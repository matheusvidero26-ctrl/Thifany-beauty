import { createFileRoute } from "@tanstack/react-router";
import lash from "@/assets/lash.png.asset.json";
import tiffany from "@/assets/tiffany_portrait.png.asset.json";
import cover from "@/assets/tiffany_cover.png.asset.json";

const WHATS = "https://wa.me/5579999896260?text=Ol%C3%A1!%20Gostaria%20de%20agendar%20um%20hor%C3%A1rio.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Tiffany Beauty — Sobrancelhas e Cílios" },
      { name: "description", content: "Design de sobrancelhas, Henna, Brow Lamination, Lash Lifting e Extensão de Cílios. Agende pelo WhatsApp (79) 99989-6260." },
      { property: "og:title", content: "Tiffany Beauty — Sobrancelhas e Cílios" },
      { property: "og:description", content: "Beleza que realça o que já é seu. Agende seu horário pelo WhatsApp." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const menu = [
  { title: "Design de sobrancelhas", items: [
    { name: "Design simples", price: "15,00" },
    { name: "Design com Henna", price: "25,00" },
    { name: "Design com Henna fio a fio", price: "35,00" },
    { name: "Design com Henna e Brow Lamination", price: "90,00" },
    { name: "Brow Lamination sem tintura", price: "60,00" },
  ] },
  { title: "Cílios", items: [
    { name: "Lash Lifting", price: "90,00" },
    { name: "Extensão de cílios tufinho", price: "40,00", from: true },
  ] },
];

function Btn({ children, dark }: { children: React.ReactNode; dark?: boolean }) {
  return (
    <a href={WHATS} target="_blank" rel="noreferrer"
      className={`inline-flex items-center gap-2 rounded-full px-7 py-3.5 font-semibold tracking-wide transition hover:scale-105 ${dark ? "bg-accent text-accent-foreground" : "bg-primary text-primary-foreground"} shadow-lg`}>
      {children}
    </a>
  );
}

function Index() {
  return (
    <div className="min-h-screen bg-background font-sans text-foreground">
      <header className="sticky top-0 z-20 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3">
          <a href="#inicio" className="font-script text-3xl text-primary">Tiffany Beauty</a>
          <nav className="hidden gap-8 text-sm font-semibold uppercase tracking-widest sm:flex">
            <a href="#sobre" className="hover:text-accent">Sobre</a>
            <a href="#servicos" className="hover:text-accent">Serviços</a>
            <a href="#promocao" className="hover:text-accent">Promoção</a>
            <a href="#contato" className="hover:text-accent">Contato</a>
          </nav>
          <a href={WHATS} target="_blank" rel="noreferrer" className="rounded-full bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground">Agendar</a>
        </div>
      </header>

      <section id="inicio" className="relative overflow-hidden bg-[radial-gradient(circle_at_20%_20%,var(--secondary),transparent_60%)]">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">Beleza que realça o que já é seu ♡</p>
            <h1 className="mt-4 font-script text-7xl leading-none text-primary md:text-8xl">Tiffany Beauty</h1>
            <p className="mt-6 max-w-md font-display text-xl text-secondary-foreground">
              Sobrancelhas e cílios feitos com carinho e cuidado em cada detalhe, para você se sentir sempre linda.
            </p>
            <div className="mt-8 flex flex-wrap gap-4">
              <Btn>Agende já seu horário</Btn>
              <a href="#servicos" className="rounded-full border-2 border-primary px-7 py-3 font-semibold text-primary">Ver serviços</a>
            </div>
          </div>
          <div className="relative mx-auto">
            <div className="absolute -inset-4 rounded-[3rem] bg-accent/20 blur-2xl" />
            <img src={cover.url} alt="Cílios e sobrancelhas feitos na Tiffany Beauty" width={828} height={1076} fetchPriority="high" className="relative aspect-[4/5] w-80 rounded-t-full rounded-b-[3rem] border-4 border-card object-cover shadow-2xl md:w-96" />
          </div>
        </div>
      </section>

      <section id="sobre" className="bg-secondary/40">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
          <img src={tiffany.url} alt="Tiffany, profissional da Tiffany Beauty" width={1254} height={1254} loading="lazy" className="mx-auto aspect-square w-full max-w-md rounded-[3rem] border-4 border-card object-cover shadow-2xl" />
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.35em] text-muted-foreground">Prazer, eu sou a</p>
            <h2 className="mt-2 font-script text-7xl text-primary">Tiffany</h2>
            <p className="mt-6 font-display text-xl text-secondary-foreground">Especialista em sobrancelhas, cílios e lash lifting.</p>
            <p className="mt-4 text-muted-foreground">Cada atendimento é feito com carinho, higiene e atenção aos detalhes, para realçar a beleza que já é sua e deixar você ainda mais confiante.</p>
          </div>
        </div>
      </section>

      <section id="servicos" className="mx-auto max-w-6xl px-5 py-20">
        <h2 className="text-center font-script text-6xl text-primary">Nossos serviços</h2>
        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {menu.map((g) => (
            <article key={g.title} className="rounded-3xl border border-border bg-card p-8 shadow-sm">
              <h3 className="font-display text-2xl font-bold text-primary">{g.title}</h3>
              <ul className="mt-6 space-y-4">
                {g.items.map((i) => (
                  <li key={i.name} className="flex items-baseline gap-3">
                    <span className="min-w-0">♡ {i.name}</span>
                    <span className="flex-1 border-b border-dotted border-border" />
                    <span className="shrink-0 font-display text-lg font-bold text-primary">
                      {i.from && <span className="mr-1 text-xs font-normal text-muted-foreground">a partir de</span>}R$ {i.price}
                    </span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="mt-10 text-center"><Btn>Agendar meu horário</Btn></div>
      </section>

      <section id="promocao" className="bg-night text-night-foreground">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-20 md:grid-cols-2">
          <img src={lash.url} alt="Promoção Black das Black Tiffany Beauty" className="mx-auto w-full max-w-sm rounded-3xl shadow-2xl ring-2 ring-accent" />
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-accent">Black Friday</p>
            <h2 className="mt-3 font-display text-5xl font-bold">Promoção <span className="font-script text-6xl font-normal text-accent">Black das Black</span></h2>
            <div className="mt-8 space-y-4">
              <div className="flex items-center justify-between rounded-2xl bg-accent/15 p-5"><span className="font-display text-xl">Lash Lifting</span><span className="text-3xl font-bold text-accent">R$ 70</span></div>
              <div className="flex items-center justify-between rounded-2xl bg-accent/15 p-5"><span className="font-display text-xl">Extensão de Cílios Tufinho</span><span className="text-3xl font-bold text-accent">R$ 40</span></div>
            </div>
            <div className="mt-8"><Btn dark>Garanta seu horário</Btn></div>
          </div>
        </div>
      </section>

      <section id="contato" className="mx-auto max-w-3xl px-5 py-20 text-center">
        <h2 className="font-script text-6xl text-primary">Agende já seu horário!</h2>
        <p className="mt-4 text-muted-foreground">Fale com a gente pelo WhatsApp e reserve o seu momento.</p>
        <p className="mt-6 font-display text-4xl font-bold text-primary">(79) 99989-6260</p>
        <div className="mt-8"><Btn>Chamar no WhatsApp</Btn></div>
      </section>

      <footer className="border-t border-border py-8 text-center text-xs font-semibold uppercase tracking-[0.3em] text-muted-foreground">
        Beleza • Autoestima • Você sempre linda ♡
      </footer>
    </div>
  );
}
