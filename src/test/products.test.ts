import { describe, expect, it } from "vitest";
import { prices, products, seriesUrl } from "@/lib/products";

describe("Prices from the sales brief", () => {
  it("charges 29 zł for an e-book", () => expect(prices.ebook).toBe(29));
  it("charges 49 zł for an audiobook", () => expect(prices.audio).toBe(49));
  it("charges 69 zł for an individual bundle", () => expect(prices.bundle).toBe(69));
  it("charges 149 zł for the complete series", () => expect(prices.series).toBe(149));
  it("compares the series with 345 zł for five separate bundles", () => {
    expect(prices.separate).toBe(345);
    expect(products.length * prices.bundle).toBe(345);
  });
  it("offers five topics", () => expect(products).toHaveLength(5));
  it("sends the full-series purchase to the supplied store product", () =>
    expect(seriesUrl).toBe(
      "https://www.naffy.io/glowawspokoju/glowa-w-spokoju-pelna-seria-5-e-bookow-5-audiobookow-sy4",
    ));
});
