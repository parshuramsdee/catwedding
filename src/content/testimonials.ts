/**
 * Client testimonials and verified recognition.
 *
 * HONESTY RULE (client brief): only add words a couple has actually written and
 * approved for publication, and only awards / press that can be verified.
 * Never fabricate quotes, names, ratings, logos or partnerships.
 * Entries with `approved: false` are kept out of the page.
 */

export type Testimonial = {
  /** The couple's own words, exactly as approved. No surrounding quotation marks. */
  quote: string;
  /** How the couple asked to be credited, e.g. "Ananya & Kabir". */
  attribution: string;
  /** The celebration or setting, e.g. "A winter wedding in Udaipur". */
  celebration?: string;
  /** Optional approved photograph (path under /public). */
  image?: {
    src: string;
    alt: string;
    width: number;
    height: number;
  };
  /** Must be true, with written consent on file, before it appears on the site. */
  approved: boolean;
};

export type Recognition = {
  /** Name of the award, publication or feature. */
  name: string;
  /** What kind of recognition, e.g. "Award", "Featured in". */
  kind: string;
};

export const testimonials: Testimonial[] = [
  // Example shape only. Do not uncomment as-is: this is not a real client.
  // {
  //   quote: "Replace with the couple's approved words.",
  //   attribution: "Couple's approved credit",
  //   celebration: "The celebration and setting",
  //   image: {
  //     src: "/media/testimonials/couple.jpg",
  //     alt: "Describe the approved photograph.",
  //     width: 1200,
  //     height: 1500,
  //   },
  //   approved: true,
  // },
];

export const recognition: Recognition[] = [
  // { name: "Verified award or publication", kind: "Featured in" },
];
