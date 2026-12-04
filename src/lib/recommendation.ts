import { z } from "zod";
import series from "@/assets/complete-series.png.asset.json";
import { prices, productIds, products, seriesUrl } from "@/lib/products";

export const recommendationInputSchema = z.object({
  description: z
    .string()
    .trim()
    .min(20, "Napisz przynajmniej 20 znaków, aby dobrać odpowiedni temat.")
    .max(1000, "Opis może mieć najwyżej 1000 znaków."),
});

const offerIds = [...productIds, "series"] as const;

export const recommendationSchema = z
  .object({
    offerId: z.enum(offerIds),
    format: z.enum(["ebook", "audio", "bundle", "series"]),
    reason: z.string().trim().min(10).max(500),
  })
  .strict()
  .superRefine((recommendation, context) => {
    const isSeries = recommendation.offerId === "series";
    if (isSeries !== (recommendation.format === "series")) {
      context.addIssue({
        code: "custom",
        message: "Pełna seria musi używać formatu series, a pojedynczy produkt wybranego formatu.",
      });
    }
  });

export type OfferRecommendation = z.infer<typeof recommendationSchema>;

const formatLabels = {
  ebook: "E-book PDF",
  audio: "Audiobook MP3",
  bundle: "E-book PDF + audiobook MP3",
} as const;

export function resolveRecommendedOffer(recommendation: OfferRecommendation) {
  if (recommendation.offerId === "series") {
    return {
      title: "Pełna seria: Głowa w spokoju",
      formatLabel: "5 e-booków PDF + 5 audiobooków MP3",
      price: prices.series,
      url: seriesUrl,
      image: series.url,
      imageAlt: "Pełna seria Głowa w spokoju — pięć e-booków i pięć audiobooków",
    };
  }

  const product = products.find((item) => item.id === recommendation.offerId);
  if (!product || recommendation.format === "series") {
    throw new Error("Nieprawidłowe połączenie produktu i formatu.");
  }

  return {
    title: product.title,
    formatLabel: formatLabels[recommendation.format],
    price: prices[recommendation.format],
    url: product[recommendation.format],
    image: product.image,
    imageAlt: `${product.title} — okładka e-booka i audiobooka`,
  };
}
