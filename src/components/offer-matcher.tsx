import { useState } from "react";
import { useServerFn } from "@tanstack/react-start";
import { ArrowRight, LoaderCircle, ShieldCheck, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { recommendOffer } from "@/lib/recommendation.functions";
import {
  recommendationInputSchema,
  resolveRecommendedOffer,
  type OfferRecommendation,
} from "@/lib/recommendation";

const examples = [
  "Sięgam po telefon automatycznie i scrolluję znacznie dłużej, niż chcę.",
  "Pracuję cały dzień, ale trudno mi skupić się na najważniejszych zadaniach.",
  "Wieczorem mam gonitwę myśli i trudno mi spokojnie zasnąć.",
];

export function OfferMatcher() {
  const matchOffer = useServerFn(recommendOffer);
  const [description, setDescription] = useState("");
  const [recommendation, setRecommendation] = useState<OfferRecommendation | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  const offer = recommendation ? resolveRecommendedOffer(recommendation) : null;

  function updateDescription(value: string) {
    setDescription(value);
    setRecommendation(null);
    setError(null);
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const parsed = recommendationInputSchema.safeParse({ description });
    if (!parsed.success) {
      setError(parsed.error.issues[0]?.message ?? "Napisz trochę więcej o swojej sytuacji.");
      return;
    }

    setLoading(true);
    setError(null);
    setRecommendation(null);
    try {
      const result = await matchOffer({ data: parsed.data });
      if (result.ok) {
        setRecommendation(result.recommendation);
      } else {
        setError(result.error);
      }
    } catch {
      setError("Nie udało się teraz dopasować oferty. Sprawdź połączenie i spróbuj ponownie.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <section
      id="dopasowanie"
      data-static-remove
      className="border-y border-border bg-card/25 px-5 py-14 sm:py-20"
    >
      <div className="mx-auto max-w-3xl">
        <div className="reveal text-center">
          <p className="text-xs font-semibold uppercase text-primary">Dopasowanie z pomocą AI</p>
          <h2 className="mt-3 text-2xl font-extrabold sm:text-4xl">Nie wiesz, od czego zacząć?</h2>
          <p className="mx-auto mt-4 max-w-xl text-sm leading-7 text-muted-foreground">
            Opisz w kilku zdaniach, z czym mierzysz się na co dzień. AI wybierze najbliższy temat i
            format, a ty zdecydujesz, czy to dla ciebie.
          </p>
        </div>

        <div className="reveal glass-card mt-9 p-5 sm:p-8">
          <div className="mb-5 flex flex-wrap justify-center gap-2">
            {examples.map((example, index) => (
              <button
                key={example}
                type="button"
                disabled={loading}
                onClick={() => updateDescription(example)}
                className="rounded-full border border-border bg-secondary/30 px-3 py-2 text-[11px] text-muted-foreground transition-colors hover:border-primary/40 hover:text-foreground disabled:cursor-not-allowed disabled:opacity-50"
              >
                {["Za dużo telefonu", "Brak skupienia", "Trudno mi zasnąć"][index]}
              </button>
            ))}
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <label htmlFor="daily-situation" className="text-sm font-semibold">
              Z czym mierzysz się na co dzień?
            </label>
            <Textarea
              id="daily-situation"
              value={description}
              onChange={(event) => updateDescription(event.target.value)}
              disabled={loading}
              maxLength={1000}
              rows={5}
              placeholder="Np. Rano budzę się bez energii, potem cały dzień odkładam ważne rzeczy i wracam do telefonu…"
              aria-describedby="matcher-privacy matcher-error"
              className="mt-3 min-h-36 resize-y rounded-2xl border-border bg-background/60 p-4 leading-7 focus-visible:border-primary/60 focus-visible:ring-primary/30"
            />
            <div className="mt-2 flex items-start justify-between gap-4 text-[11px] leading-5 text-muted-foreground">
              <p id="matcher-privacy" className="max-w-md">
                Nie zapisuję Twojego opisu. To dopasowanie oferty, nie diagnoza ani porada medyczna.
              </p>
              <span className="shrink-0 tabular-nums">{description.length}/1000</span>
            </div>
            <p id="matcher-error" role="alert" className="mt-3 text-sm text-destructive">
              {error}
            </p>
            <Button
              type="submit"
              variant="gold"
              size="lg"
              disabled={loading}
              className="mt-2 h-12 w-full text-sm"
            >
              {loading ? <LoaderCircle className="animate-spin" /> : <Sparkles />}
              {loading ? "Dopasowuję ofertę…" : "Dopasuj mój pierwszy krok"}
            </Button>
          </form>

          <div aria-live="polite" aria-busy={loading}>
            {loading && (
              <p className="mt-5 text-center text-xs leading-6 text-muted-foreground">
                Analizuję opis i porównuję go z pięcioma tematami. To może potrwać kilkanaście
                sekund.
              </p>
            )}

            {offer && recommendation && (
              <article className="mt-7 rounded-2xl border border-primary/35 bg-primary/5 p-4 shadow-gold sm:p-6">
                <div className="grid grid-cols-[88px_minmax(0,1fr)] gap-4 sm:grid-cols-[128px_minmax(0,1fr)] sm:gap-6">
                  <img
                    src={offer.image}
                    alt={offer.imageAlt}
                    className="aspect-square w-full object-contain"
                    loading="lazy"
                  />
                  <div className="min-w-0">
                    <p className="flex items-center gap-1.5 text-[10px] font-semibold uppercase text-primary">
                      <Sparkles className="size-3.5" /> Dopasowano do opisu
                    </p>
                    <h3 className="mt-2 text-lg font-extrabold leading-snug sm:text-2xl">
                      {offer.title}
                    </h3>
                    <p className="mt-2 text-xs leading-5 text-muted-foreground sm:text-sm">
                      {offer.formatLabel}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-primary">{offer.price} zł</p>
                  </div>
                </div>
                <p className="mt-5 text-sm leading-7 text-muted-foreground">
                  {recommendation.reason}
                </p>
                <Button asChild variant="gold" size="lg" className="mt-5 h-12 w-full text-sm">
                  <a
                    href={offer.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${offer.title}: ${offer.formatLabel}, ${offer.price} zł — otwórz ofertę w nowej karcie`}
                  >
                    Zobacz dopasowaną ofertę <ArrowRight />
                  </a>
                </Button>
                <p className="mt-4 flex items-center justify-center gap-2 text-center text-[10px] text-muted-foreground">
                  <ShieldCheck className="size-3.5 text-primary" /> Zakup w zewnętrznym sklepie,
                  dostęp od razu
                </p>
              </article>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
