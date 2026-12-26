export type CategoryId =
  | 'keychains'
  | 'hair-clips'
  | 'accessories'
  | 'phone-cases'
  | 'scrunchies'
  | 'bags-special';

export interface Category {
  id: CategoryId;
  title: string;
  shortTitle: string;
  eyebrow: string;
  description: string;
  ctaLabel: string;
  accentBg: string;
  coverImage: string;
  coverAlt: string;
}

export const categories: Category[] = [
  {
    id: 'keychains',
    title: 'Crochet Keychains',
    shortTitle: 'Keychains',
    eyebrow: 'Pocket-Sized Joy',
    description:
      'Cute food charms, delicate flowers, mini rose bouquets, guitars, footballs, and personalized bag charms crafted stitch by stitch.',
    ctaLabel: 'Explore Keychains',
    accentBg: 'bg-blush-soft',
    coverImage: '/images/products/lily-of-valley-charm.webp',
    coverAlt: 'Handmade lavender Lily of the Valley crochet bag charm',
  },
  {
    id: 'hair-clips',
    title: 'Crochet Hair Clips',
    shortTitle: 'Hair Clips',
    eyebrow: 'Sweet Hair Details',
    description:
      'Playful cat ear snap clips, floral claw clips, tulip tie-on headbands, pearl-centre hijab pins, and curated clip combos.',
    ctaLabel: 'Explore Hair Clips',
    accentBg: 'bg-lilac-soft',
    coverImage: '/images/products/floral-claw-clips.webp',
    coverAlt: 'Handmade yellow, red, and black-white floral crochet claw clips',
  },
  {
    id: 'accessories',
    title: 'Crochet Accessories',
    shortTitle: 'Accessories',
    eyebrow: 'Thoughtful Everyday Touches',
    description:
      'Traditional floral parandis, mushroom lip balm holders, couple wrist bands, and lace-stitch trinket coaster bowls for your dresser.',
    ctaLabel: 'Explore Accessories',
    accentBg: 'bg-sage-soft',
    coverImage: '/images/products/floral-parandi.webp',
    coverAlt: 'Handmade floral crochet parandi with pearls and tassels',
  },
  {
    id: 'phone-cases',
    title: 'Crochet Phone Cases',
    shortTitle: 'Phone Cases',
    eyebrow: 'Custom-Fit Covers',
    description:
      'Soft, cushioned handmade covers tailored to your phone model with charming bows, flowers, and custom colour palettes.',
    ctaLabel: 'Explore Phone Cases',
    accentBg: 'bg-blush-soft',
    coverImage: '/images/products/pink-bow-phone-case.webp',
    coverAlt: 'Handmade pink and cream bow crochet phone cover',
  },
  {
    id: 'scrunchies',
    title: 'Crochet Scrunchies',
    shortTitle: 'Scrunchies',
    eyebrow: 'Soft & Ruffled',
    description:
      'Gentle-on-hair ruffle scrunchies, shimmer-edge designs, watermelon cuts, and layered petal blossom styles in joyful shades.',
    ctaLabel: 'Explore Scrunchies',
    accentBg: 'bg-turquoise-soft',
    coverImage: '/images/products/pink-blossom-scrunchie.webp',
    coverAlt: 'Handmade pink and cream blossom crochet scrunchie',
  },
  {
    id: 'bags-special',
    title: 'Bags & Special Creations',
    shortTitle: 'Bags',
    eyebrow: 'Forever Gifts',
    description:
      'Aesthetic handmade shoulder bags and forever crochet flower bouquets wrapped cleanly for birthdays, anniversaries, and sweet surprises.',
    ctaLabel: 'Explore More',
    accentBg: 'bg-lilac-soft',
    coverImage: '/images/products/blush-blossom-bouquet.webp',
    coverAlt: 'Handmade Blush Blossom signature crochet flower bouquet',
  },
];
