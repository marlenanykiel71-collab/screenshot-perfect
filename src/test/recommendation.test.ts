import { describe, expect, it } from "vitest";
import { prices, products, seriesUrl } from "@/lib/products";
import {
  recommendationInputSchema,
  recommendationSchema,
  resolveRecommendedOffer,
} from "@/lib/recommendation";

describe("AI offer recommendations", () => {
  it("requires a meaningful description of at least 20 characters", () => {
    expect(recommendationInputSchema.safeParse({ description: "Za mało" }).success).toBe(false);
    expect(
      recommendationInputSchema.safeParse({
        description: "Mam trudności ze skupieniem podczas codziennej pracy.",
      }).success,
    ).toBe(true);
  });

  it("limits a description to 1000 characters", () => {
    expect(recommendationInputSchema.safeParse({ description: "a".repeat(1001) }).success).toBe(
      false,
    );
  });

  it("rejects a full-series format attached to a single product", () => {
    expect(
      recommendationSchema.safeParse({
        offerId: "sleep",
        format: "series",
        reason: "Ten wybór nie powinien przejść walidacji.",
      }).success,
    ).toBe(false);
  });

  it("uses the catalog audiobook price and purchase URL", () => {
    const product = products.find((item) => item.id === "sleep");
    const recommendation = recommendationSchema.parse({
      offerId: "sleep",
      format: "audio",
      reason: "Wieczorna rutyna i spokojniejsze zasypianie odpowiadają Twojemu opisowi.",
    });
    const offer = resolveRecommendedOffer(recommendation);
    expect(offer.price).toBe(prices.audio);
    expect(offer.url).toBe(product?.audio);
  });

  it("allows the complete series and uses its catalog price and URL", () => {
    const recommendation = recommendationSchema.parse({
      offerId: "series",
      format: "series",
      reason: "Opis obejmuje kilka obszarów, dlatego pełna seria daje najszerszy wybór.",
    });
    const offer = resolveRecommendedOffer(recommendation);
    expect(offer.price).toBe(149);
    expect(offer.url).toBe(seriesUrl);
  });
});
