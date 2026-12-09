/**
 * Signature weddings — the homepage portfolio.
 *
 * The brief requires ACTUAL Catapult projects here and forbids AI-generated
 * weddings as portfolio work. No client projects have been supplied yet, so every
 * entry below is a LAYOUT PLACEHOLDER: titles describe the setting only, the
 * imagery is AI concept imagery, and `placeholder: true` makes the section show a
 * visible "Layout placeholder" label on each one.
 *
 * To publish a real project: replace the entry, set `placeholder: false`, and add
 * `href` once its detail page exists. Never invent couples, venues, dates or claims.
 */

export type PortfolioImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type SignatureWedding = {
  slug: string;
  /** Project title, e.g. the couple's names once the client approves them. */
  title: string;
  /** Destination or setting. */
  destination: string;
  /** One short line describing the design concept. */
  designConcept: string;
  /** Oversized architectural photograph (landscape). */
  wide: PortfolioImage;
  /** Offset portrait photograph (4:5). */
  portrait: PortfolioImage;
  /** Detail page. Leave undefined until the page exists — no link is rendered. */
  href?: string;
  /** True while the entry is a layout placeholder rather than a client project. */
  placeholder: boolean;
};

const WIDE = { width: 2000, height: 1116 };
const PORTRAIT = { width: 1200, height: 1500 };

export const SIGNATURE_WEDDINGS: SignatureWedding[] = [
  {
    slug: "lakeside-palace-ceremony",
    title: "A Lakeside Palace Ceremony",
    destination: "Lakeside terrace at dusk",
    designConcept:
      "A floral mandap and a diya-lit aisle, composed for the last light over the water.",
    wide: {
      src: "/media/concept/mandap-wide.jpg",
      alt: "A floral mandap with a sacred fire on a lakeside terrace at dusk, guests seated either side of an aisle lined with diyas and rose petals.",
      ...WIDE,
    },
    portrait: {
      src: "/media/concept/newbeginning-portrait.jpg",
      alt: "A couple, seen from behind, walk hand in hand along a petal-strewn causeway towards a lake pavilion at sunrise.",
      ...PORTRAIT,
    },
    placeholder: true,
  },
  {
    slug: "courtyard-of-marigolds",
    title: "A Courtyard of Marigolds",
    destination: "Sandstone haveli courtyard",
    designConcept:
      "A canopy of marigold strands over carved arches, with brass urns of turmeric and flowers.",
    wide: {
      src: "/media/concept/haldi-wide.jpg",
      alt: "A sandstone haveli courtyard under a canopy of marigold strands, a path of yellow petals leading to a family dressed in yellow.",
      ...WIDE,
    },
    portrait: {
      src: "/media/concept/haldi-portrait.jpg",
      alt: "A bride in a mustard-yellow lehenga, seen from behind, in a courtyard hung with marigold garlands.",
      ...PORTRAIT,
    },
    placeholder: true,
  },
  {
    slug: "night-beneath-chandeliers",
    title: "A Night Beneath the Chandeliers",
    destination: "Palace durbar hall",
    designConcept:
      "Crystal, candle and strands of jasmine, turning a durbar hall into an evening of music.",
    wide: {
      src: "/media/concept/sangeet-wide.jpg",
      alt: "A palace durbar hall lit by crystal chandeliers, guests dancing before a stage of musicians.",
      ...WIDE,
    },
    portrait: {
      src: "/media/concept/sangeet-portrait.jpg",
      alt: "A bride in a wine-and-gold sequined lehenga, seen from behind, beneath a crystal chandelier.",
      ...PORTRAIT,
    },
    placeholder: true,
  },
  {
    slug: "garden-afternoon-in-silk",
    title: "A Garden Afternoon in Silk",
    destination: "Garden lawn",
    designConcept:
      "Jewel-coloured silk drapes and a flower-decked swing, for an afternoon of henna and song.",
    wide: {
      src: "/media/concept/mehendi-wide.jpg",
      alt: "A garden lawn under jewel-coloured silk drapes, guests seated for henna around a flower-decked swing.",
      ...WIDE,
    },
    portrait: {
      src: "/media/concept/mehendi-portrait.jpg",
      alt: "A bride in an emerald lehenga, seen from behind, crossing a lawn beneath silk drapes.",
      ...PORTRAIT,
    },
    placeholder: true,
  },
  {
    slug: "candlelight-under-old-trees",
    title: "Candlelight Under the Old Trees",
    destination: "Night garden lawn",
    designConcept:
      "Chandeliers hung from old branches above an aisle of white flowers and candlelight.",
    wide: {
      src: "/media/concept/reception-wide.jpg",
      alt: "A night lawn with chandeliers hung from old trees above a candlelit aisle of white flowers leading to a reception stage.",
      ...WIDE,
    },
    portrait: {
      src: "/media/concept/engagement-portrait.jpg",
      alt: "A bride in a blush lehenga, seen from behind, walks beneath a rose and wisteria pergola.",
      ...PORTRAIT,
    },
    placeholder: true,
  },
];
