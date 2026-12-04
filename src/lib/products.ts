import morning from "@/assets/morning.png.asset.json";
import dopamine from "@/assets/dopamine.png.asset.json";
import stoicism from "@/assets/stoicism.png.asset.json";
import focus from "@/assets/focus.png.asset.json";
import sleep from "@/assets/sleep.png.asset.json";

const shop = "https://www.naffy.io/glowawspokoju/";
export const prices = { ebook: 29, audio: 49, bundle: 69, series: 149, separate: 345 };
export const seriesUrl = shop + "glowa-w-spokoju-pelna-seria-5-e-bookow-5-audiobookow-sy4";

export const productIds = ["morning", "dopamine", "stoicism", "focus", "sleep"] as const;
export type ProductId = (typeof productIds)[number];

type Product = {
  id: ProductId;
  title: string;
  theme: string;
  image: string;
  description: string;
  ebook: string;
  audio: string;
  bundle: string;
};

export const products: Product[] = [
  {
    id: "morning",
    title: "Poranna rutyna",
    theme: "PORANEK",
    image: morning.url,
    description:
      "Jak zbudować poranną rutynę dającą energię na cały dzień. Plan pierwszej godziny dnia i 30 dni wdrożenia.",
    ebook: shop + "jak-zbudowac-poranna-rutyne-dajaca-energie-na-caly-dzien-flp",
    audio: shop + "audiobook-jak-zbudowac-poranna-rutyne-wersja-audio-psh",
    bundle: shop + "pakiet-poranna-rutyna-e-book-audiobook-gfi",
  },
  {
    id: "dopamine",
    title: "Dopamina pod kontrolą",
    theme: "TELEFON",
    image: dopamine.url,
    description:
      "Jak oderwać się od telefonu i odzyskać skupienie. 48-godzinny reset i plan na 30 dni.",
    ebook:
      shop +
      "e-book-dopamina-pod-kontrola-jak-oderwac-sie-od-telefonu-i-odzyskac-skupienie-w-30-dni-9oc",
    audio: shop + "audiobook-dopamina-pod-kontrola-wersja-audio-khc",
    bundle: shop + "pakiet-dopamina-pod-kontrola-e-book-audiobook-liw",
  },
  {
    id: "stoicism",
    title: "Stoicyzm w praktyce",
    theme: "SPOKÓJ",
    image: stoicism.url,
    description:
      "Starożytna filozofia na stres, trudnych ludzi i niepewność. Trzy ćwiczenia po 5 minut dziennie.",
    ebook: shop + "starozytna-filozofia-ktora-rozwiazuje-nowoczesne-problemy-zkg",
    audio: shop + "audiobook-stoicyzm-w-praktyce-wersja-audio-2h6",
    bundle: shop + "pakiet-stoicyzm-w-praktyce-e-book-audiobook-igz",
  },
  {
    id: "focus",
    title: "Głęboka praca",
    theme: "SKUPIENIE",
    image: focus.url,
    description:
      "Jak skupić się w pracy i robić więcej bez wypalenia. Bloki skupienia i granice dla maili i spotkań.",
    ebook: shop + "gleboka-praca-jak-skupic-sie-w-pracy-i-robic-wiecej-bez-wypalenia-r3j",
    audio: shop + "gleboka-praca-wersja-audio-dgz",
    bundle: shop + "pakiet-gleboka-praca-e-book-audiobook-vhn",
  },
  {
    id: "sleep",
    title: "Sen, który regeneruje",
    theme: "SEN",
    image: sleep.url,
    description:
      "Jak wysypiać się lepiej w 30 dni. Wieczorna rutyna, sypialnia, która usypia, i sposób na gonitwę myśli.",
    ebook: shop + "sen-ktory-regeneruje-jak-wysypiac-sie-lepiej-w-30-dni-k1g",
    audio: shop + "sen-ktory-regeneruje-wersja-audio-v7v",
    bundle: shop + "pakiet-sen-ktory-regeneruje-e-book-audiobook-2no",
  },
];
