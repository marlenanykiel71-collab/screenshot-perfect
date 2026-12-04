import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  BookOpen,
  Headphones,
  Check,
  Sunrise,
  Smartphone,
  Focus,
  Moon,
  Wind,
  ChevronDown,
  ShieldCheck,
  Download,
  Sparkles,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { OfferMatcher } from "@/components/offer-matcher";
import { products, prices, seriesUrl } from "@/lib/products";
import series from "@/assets/complete-series.png.asset.json";
import avatar from "@/assets/profile-avatar.png.asset.json";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Głowa w spokoju — e-booki i audiobooki na spokojniejsze 30 dni" },
      {
        name: "description",
        content:
          "Odzyskaj spokój głowy w 30 dni. Pięć przewodników o poranku, telefonie, stoicyzmie, skupieniu i śnie. E-booki od 29 zł, pełna seria 149 zł.",
      },
      { property: "og:title", content: "Głowa w spokoju — mniej chaosu, więcej spokoju" },
      {
        property: "og:description",
        content:
          "Pięć e-booków i pięć audiobooków z planem na 30 dni. Poznaj pełną serię za 149 zł.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const familiar = [
  { icon: Sunrise, text: "Budzisz się zmęczony i naciskasz drzemkę trzy razy." },
  { icon: Smartphone, text: "Sięgasz po telefon, zanim zdążysz pomyśleć." },
  { icon: Focus, text: "Cały dzień jesteś zajęty, a ważne rzeczy stoją." },
  { icon: Moon, text: "Wieczorem nie możesz wyłączyć głowy." },
  { icon: Wind, text: "Drobiazgi i cudze humory wyprowadzają cię z równowagi." },
];
const changes = [
  ["Chaos rano", "Poranek, który daje energię"],
  ["Odruchowe scrollowanie", "Telefon jako narzędzie, nie pan"],
  ["Zajęty cały dzień", "2–3 godziny prawdziwego skupienia"],
  ["Gonitwa myśli w nocy", "Spokojny sen"],
  ["Reagowanie na wszystko", "Spokój tam, gdzie masz wpływ"],
];
const faqs = [
  [
    "W jakiej formie dostanę produkt?",
    "E-book w PDF, audiobook w plikach MP3. Dostajesz je od razu po zakupie.",
  ],
  ["Na czym mogę czytać i słuchać?", "Na telefonie, tablecie i komputerze."],
  ["Czy to dla mnie, jeśli nie mam dużo czasu?", "Tak, każdy plan to jeden mały krok dziennie."],
  ["Jak zapłacę?", "Bezpiecznie przez Stripe, kartą lub BLIK."],
];

function Index() {
  const heroRef = useRef<HTMLElement>(null);
  const [showBar, setShowBar] = useState(false);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08 },
    );
    document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
    const heroObserver = new IntersectionObserver(([entry]) => {
      if (entry) setShowBar(!entry.isIntersecting);
    });
    if (heroRef.current) heroObserver.observe(heroRef.current);
    return () => {
      observer.disconnect();
      heroObserver.disconnect();
    };
  }, []);

  return (
    <main className="overflow-x-clip bg-background font-sans text-foreground">
      <section
        ref={heroRef}
        className="spotlight relative isolate px-5 pb-12 pt-9 text-center sm:pb-16 sm:pt-12"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
        >
          {Array.from({ length: 22 }, (_, i) => (
            <span
              key={i}
              className="dust absolute h-px w-px rounded-full bg-primary/60"
              style={{
                left: `${12 + ((i * 37) % 76)}%`,
                top: `${10 + ((i * 13) % 60)}%`,
                animationDuration: `${9 + (i % 7)}s`,
                animationDelay: `${-i * 1.7}s`,
              }}
            />
          ))}
        </div>
        <img
          src={avatar.url}
          alt="Głowa w spokoju — aureola nad postacią"
          className="mx-auto h-14 w-14 rounded-full border border-primary/40 object-cover shadow-gold sm:h-16 sm:w-16"
        />
        <a
          href="https://www.tiktok.com/@glowa.w.spokoju"
          target="_blank"
          rel="noopener noreferrer"
          className="mt-3 inline-block text-xs font-medium text-muted-foreground transition-colors hover:text-primary"
        >
          @glowa.w.spokoju
        </a>
        <p className="mt-7 text-[10px] font-semibold uppercase text-primary sm:mt-8 sm:text-xs">
          Mniej chaosu. Więcej spokoju.
        </p>
        <h1 className="mx-auto mt-4 max-w-4xl text-[34px] font-extrabold leading-[1.18] sm:text-5xl lg:text-[64px]">
          Odzyskaj spokój głowy
          <br className="hidden sm:block" /> <span className="text-primary">w 30 dni</span>
        </h1>
        <p className="mx-auto mt-5 max-w-xl text-sm leading-7 text-muted-foreground sm:text-base">
          Pięć krótkich przewodników z planem na każdy dzień: poranek, telefon, stoicyzm, skupienie
          i sen. <span className="text-foreground">Czytaj albo słuchaj.</span>
        </p>
        <Button
          variant="gold"
          size="lg"
          className="mt-7 h-12 px-7"
          data-scroll-to="oferta"
          onClick={() =>
            document.getElementById("oferta")?.scrollIntoView({
              behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
                ? "instant"
                : "smooth",
            })
          }
        >
          Zobacz e-booki <ArrowDown />
        </Button>
        <div className="mx-auto mt-8 flex max-w-lg items-center justify-center gap-5 text-[10px] text-muted-foreground sm:text-xs">
          <span className="flex items-center gap-2">
            <BookOpen className="size-3.5 text-primary" /> E-booki PDF
          </span>
          <span className="flex items-center gap-2">
            <Headphones className="size-3.5 text-primary" /> Audiobooki MP3
          </span>
          <span className="flex items-center gap-2">
            <Check className="size-3.5 text-primary" /> Plan na 30 dni
          </span>
        </div>
        <img
          src={series.url}
          alt="Głowa w spokoju — pięć okładek e-booków i pięć audiobooków pełnej serii"
          className="mx-auto mt-4 aspect-square w-full max-w-[490px] object-contain sm:mt-0 sm:max-w-[560px]"
          fetchPriority="high"
        />
        <div className="mx-auto h-8 w-px bg-primary/40" aria-hidden="true" />
      </section>

      <section className="mx-auto max-w-5xl px-5 py-14 sm:py-20">
        <div className="reveal text-center">
          <p className="text-xs font-semibold uppercase text-primary">Nie jesteś w tym sam</p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Czy to brzmi znajomo?</h2>
        </div>
        <div className="mx-auto mt-9 max-w-2xl space-y-3">
          {familiar.map(({ icon: Icon, text }) => (
            <div
              key={text}
              className="reveal glass-card grid grid-cols-[40px_minmax(0,1fr)] items-center gap-4 px-5 py-5"
            >
              <Icon className="size-6 justify-self-center text-primary/80" />
              <p className="text-sm leading-6 text-muted-foreground sm:text-base">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <OfferMatcher />

      <section className="border-y border-border bg-card/25 px-5 py-14 sm:py-20">
        <div className="mx-auto max-w-3xl">
          <div className="reveal text-center">
            <p className="text-xs font-semibold uppercase text-primary">
              Małe kroki. Realna zmiana.
            </p>
            <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Co się zmieni</h2>
          </div>
          <div className="mt-10 grid grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] gap-x-3 border-b border-border pb-4 text-xs font-semibold sm:gap-x-6">
            <span className="text-muted-foreground">PRZED</span>
            <span />
            <span className="text-primary">PO 30 DNIACH</span>
          </div>
          {changes.map(([before, after]) => (
            <div
              key={before}
              className="reveal grid grid-cols-[minmax(0,1fr)_24px_minmax(0,1fr)] items-center gap-x-3 border-b border-border py-5 text-xs leading-6 sm:gap-x-6 sm:text-sm"
            >
              <span className="text-muted-foreground">{before}</span>
              <ArrowRight className="size-4 text-primary/60" />
              <span className="font-medium text-foreground">{after}</span>
            </div>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-5xl px-5 py-16 sm:py-24">
        <div className="reveal text-center">
          <p className="text-xs font-semibold uppercase text-primary">Bez rewolucji. Bez presji.</p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Jak to działa?</h2>
        </div>
        <div className="mt-12 grid gap-9 sm:grid-cols-3 sm:gap-8">
          {[
            ["Wybierz swój temat", "Wybierasz temat, który najbardziej cię dziś uwiera."],
            ["Czytaj albo słuchaj", "W kilkadziesiąt minut masz całą wiedzę."],
            ["Zrób jeden mały krok", "Każdego dnia przez 30 dni. Plan jest rozpisany."],
          ].map(([title, text], i) => (
            <div key={title} className="reveal text-center">
              <span className="text-4xl font-extrabold text-primary/50">0{i + 1}</span>
              <h3 className="mt-4 text-base font-bold">{title}</h3>
              <p className="mx-auto mt-3 max-w-xs text-sm leading-7 text-muted-foreground">
                {text}
              </p>
            </div>
          ))}
        </div>
      </section>

      <section id="oferta" className="mx-auto max-w-6xl scroll-mt-8 px-5 pb-16 pt-5 sm:pb-24">
        <div className="reveal text-center">
          <p className="text-xs font-semibold uppercase text-primary">
            Twoje 30 dni zaczyna się tutaj
          </p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Wybierz swój pierwszy krok</h2>
          <p className="mt-4 text-sm text-muted-foreground">
            Jeden temat. Jeden mały krok dziennie. Więcej spokoju.
          </p>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <article
              key={product.title}
              className="reveal glass-card flex min-w-0 flex-col overflow-hidden p-5 sm:p-6"
            >
              <img
                src={product.image}
                alt={`${product.title} — okładka e-booka i audiobooka`}
                className="aspect-square w-full object-contain"
                loading="lazy"
              />
              <p className="mt-3 text-[10px] font-semibold text-primary">{product.theme}</p>
              <h3 className="mt-2 text-xl font-extrabold">{product.title}</h3>
              <p className="mb-6 mt-3 text-[13px] leading-6 text-muted-foreground">
                {product.description}
              </p>
              <div className="mt-auto grid grid-cols-3 gap-2">
                {(
                  [
                    ["E-book", prices.ebook, product.ebook, "purchase"],
                    ["Audiobook", prices.audio, product.audio, "purchase"],
                    ["Pakiet", prices.bundle, product.bundle, "gold"],
                  ] as const
                ).map(([name, price, url, variant]) => (
                  <Button
                    asChild
                    variant={variant}
                    key={name}
                    className="h-14 min-w-0 flex-col gap-0.5 px-1 text-[10px]"
                  >
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${product.title}: ${name} ${price} zł`}
                    >
                      <span>{name}</span>
                      <span className="text-xs font-bold">{price} zł</span>
                    </a>
                  </Button>
                ))}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-20">
        <div className="reveal glass-card relative overflow-hidden border-primary/40 p-6 text-center shadow-gold sm:p-10">
          <span className="inline-flex items-center gap-2 rounded-full bg-primary px-4 py-2 text-[10px] font-bold text-primary-foreground">
            <Sparkles className="size-3.5" /> NAJLEPSZA OFERTA
          </span>
          <h2 className="mx-auto mt-6 max-w-2xl text-2xl font-extrabold leading-snug sm:text-4xl">
            Pełna seria:
            <br />5 e-booków + 5 audiobooków
          </h2>
          <p className="mt-4 text-sm leading-7 text-muted-foreground">
            Wszystkie pięć tematów w PDF i MP3,
            <br className="sm:hidden" /> każdy z planem na 30 dni.
          </p>
          <img
            src={series.url}
            alt="Pełna seria Głowa w spokoju — wszystkie e-booki i audiobooki"
            className="mx-auto aspect-square w-full max-w-[500px] object-contain"
            loading="lazy"
          />
          <div className="flex items-center justify-center gap-5">
            <del className="text-xl text-muted-foreground">{prices.separate} zł</del>
            <span className="text-5xl font-extrabold text-primary">{prices.series} zł</span>
          </div>
          <p className="mx-auto mt-4 max-w-sm text-xs leading-6 text-muted-foreground">
            Tyle kosztowałyby wszystkie pakiety kupowane osobno.
          </p>
          <Button asChild variant="gold" size="lg" className="mt-7 h-14 w-full max-w-sm text-sm">
            <a href={seriesUrl} target="_blank" rel="noopener noreferrer">
              Chcę całą serię <ArrowRight />
            </a>
          </Button>
          <div className="mt-5 flex flex-wrap justify-center gap-4 text-[10px] text-muted-foreground">
            <span className="flex items-center gap-1.5">
              <Download className="size-3.5" /> Dostęp od razu
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="size-3.5" /> Bezpieczna płatność
            </span>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-20 sm:pb-24">
        <div className="reveal text-center">
          <p className="text-xs font-semibold uppercase text-primary">Warto wiedzieć</p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Masz pytania?</h2>
        </div>
        <div className="mt-9">
          {faqs.map(([question, answer]) => (
            <details key={question} className="reveal group border-b border-border py-5">
              <summary className="grid cursor-pointer list-none grid-cols-[minmax(0,1fr)_20px] items-center gap-4 text-sm font-semibold [&::-webkit-details-marker]:hidden">
                {question}
                <ChevronDown className="size-4 text-primary transition-transform group-open:rotate-180" />
              </summary>
              <p className="pt-4 text-sm leading-7 text-muted-foreground">{answer}</p>
            </details>
          ))}
        </div>
      </section>

      <footer className="border-t border-border px-5 pb-28 pt-10 text-center sm:pb-10">
        <p className="text-xl font-extrabold">
          Głowa w spokoju<span className="text-primary">.</span>
        </p>
        <p className="mt-3 text-xs text-muted-foreground">Mniej chaosu, więcej spokoju</p>
        <div className="mt-6 flex flex-wrap justify-center gap-x-6 gap-y-3 text-xs">
          <a
            href="https://www.tiktok.com/@glowa.w.spokoju"
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary hover:underline"
          >
            @glowa.w.spokoju
          </a>
          <a
            href="https://www.naffy.io/glowawspokoju"
            target="_blank"
            rel="noopener noreferrer"
            className="text-muted-foreground hover:text-foreground"
          >
            Wszystkie produkty w sklepie <ArrowRight className="ml-1 inline size-3" />
          </a>
        </div>
        <div className="mt-7 flex justify-center gap-5 text-[10px] text-muted-foreground">
          <a
            href="https://www.naffy.io/glowawspokoju/terms"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Regulamin
          </a>
          <a
            href="https://www.naffy.io/glowawspokoju/privacy"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-foreground"
          >
            Polityka prywatności
          </a>
          <span>© 2026</span>
        </div>
      </footer>
      {
        <div
          data-sticky-bar
          hidden={!showBar}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-primary/20 bg-background/95 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl sm:hidden"
        >
          <Button asChild variant="gold" className="h-11 w-full">
            <a href={seriesUrl} target="_blank" rel="noopener noreferrer">
              Pełna seria {prices.series} zł <ArrowRight />
            </a>
          </Button>
        </div>
      }
    </main>
  );
}
