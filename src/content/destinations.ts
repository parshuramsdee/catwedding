/**
 * Destinations — the homepage destination explorer.
 *
 * The brief allows "only destinations confirmed by the client". None have been
 * confirmed yet, so the entries below are SAMPLE SETTINGS named by setting type
 * (never a real city or venue), illustrated with AI concept imagery, and
 * `placeholder: true` shows a visible "Sample setting" label on each.
 *
 * To publish a confirmed destination: replace the entry, set `placeholder: false`.
 */

export type DestinationImage = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

export type Destination = {
  slug: string;
  /** Destination name as shown in the selector. */
  name: string;
  /** Short editorial introduction. */
  intro: string;
  /** Featured venue types. */
  venueTypes: string[];
  /** Full-width architectural image (landscape). */
  image: DestinationImage;
  /** Where the destination-specific enquiry leads. */
  enquiryHref: string;
  /** True while the entry is a sample setting rather than a confirmed destination. */
  placeholder: boolean;
};

const WIDE = { width: 2000, height: 1116 };

export const DESTINATIONS: Destination[] = [
  {
    slug: "lake-palaces",
    name: "Lake Palaces",
    intro:
      "Still water, pale stone and a sky that turns rose at dusk. Vows here are timed to the light, with the lake as the last witness.",
    venueTypes: ["Lakeside terraces", "Palace courtyards", "Island pavilions"],
    image: {
      src: "/media/concept/mandap-wide.jpg",
      alt: "A floral mandap on a lakeside terrace at dusk, a palace lit across the water.",
      ...WIDE,
    },
    enquiryHref: "#consultation",
    placeholder: true,
  },
  {
    slug: "heritage-havelis",
    name: "Heritage Havelis",
    intro:
      "Carved sandstone, shaded arcades and courtyards made for gathering. Intimate in scale, generous in spirit, ideal for the rituals of family.",
    venueTypes: ["Sandstone courtyards", "Pillared arcades", "Rooftop terraces"],
    image: {
      src: "/media/concept/haldi-wide.jpg",
      alt: "A sandstone haveli courtyard with carved arches beneath a canopy of marigold strands.",
      ...WIDE,
    },
    enquiryHref: "#consultation",
    placeholder: true,
  },
  {
    slug: "garden-estates",
    name: "Garden Estates",
    intro:
      "Lawns, old trees and rose walks that change with the hour, from silk-draped afternoons to evenings strung with light.",
    venueTypes: ["Rose gardens", "Open lawns", "Pergola walks"],
    image: {
      src: "/media/concept/mehendi-wide.jpg",
      alt: "A garden lawn hung with jewel-coloured silk drapes, a flower-decked swing at its centre.",
      ...WIDE,
    },
    enquiryHref: "#consultation",
    placeholder: true,
  },
  {
    slug: "royal-durbar-halls",
    name: "Royal Durbar Halls",
    intro:
      "Gilded ceilings, crystal chandeliers and polished marble. Grand rooms for the nights that call for music and dancing.",
    venueTypes: ["Durbar halls", "Mirrored ballrooms", "Palace galleries"],
    image: {
      src: "/media/concept/sangeet-wide.jpg",
      alt: "A palace durbar hall lit by crystal chandeliers, with a stage of musicians at its far end.",
      ...WIDE,
    },
    enquiryHref: "#consultation",
    placeholder: true,
  },
];
