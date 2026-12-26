/**
 * Genuine customer reviews transcribed verbatim from the supplied Instagram DM
 * screenshots in `reviews/`.
 *
 * No customer names, identities, or numerical star ratings have been invented.
 */

export interface Testimonial {
  id: string;
  product: string;
  quote: string;
  tag: string;
}

export const testimonials: Testimonial[] = [
  {
    id: 'review-rose-keychain',
    product: 'Rose Crochet Keychain',
    quote:
      "it's honestly so cute 😭❤️ The little roses are my favourite part😭. The detailing is really pretty and neat, it looks just like the pictures. Such a cute little keychain!💗✨",
    tag: 'Verified Instagram DM Review',
  },
  {
    id: 'review-phone-cover',
    product: 'Red & White Crochet Phone Cover',
    quote:
      '❤️🤍 A little handmade cuteness delivered with so much love! 🧶🎀 The red and white crochet cover with its tiny flower charm is just TOO ADORABLE 🌼🥹 Loved the quality, the affordable price, and how quickly she delivered it! Thank you for making my phone look this cute. Definitely recommending her work! 💌✨',
    tag: 'Verified Instagram DM Review',
  },
  {
    id: 'review-guitar-keychain',
    product: 'Guitar Crochet Keychain',
    quote:
      "I received the guitar crochet and I genuinely loved it!! Every stitch and all the detailing is so cute, you can tell how much effort went into making it. Everything is so nicely done, I’m really happy with it 🥺❤️ thank youu!!",
    tag: 'Verified Instagram DM Review',
  },
  {
    id: 'review-spiderman-band',
    product: 'Spider-Man Wrist Band',
    quote:
      'Spider Man Band is honestly one of the best! The overall experience was amazing, and the quality, presentation and service were all really impressive. Everything was well managed, and you can clearly see the effort put into it. I genuinely loved it and would definitely recommend Spider Man Band to others. Keep up the great work! ❤️',
    tag: 'Verified Instagram DM Review',
  },
  {
    id: 'review-custom-budget',
    product: 'Handmade Crochet Order',
    quote:
      "Order received hogya h Thank you so much bohot accha bnaya h aapne jaise Maine expect Kiya tha waisa hi bna h it's too beautiful and also very reasonable price ... sasta or accha ... Again thank you for the best and budget friendly 🧶✨🥰",
    tag: 'Verified Instagram DM Review',
  },
  {
    id: 'review-parandi',
    product: 'Floral Crochet Parandi',
    quote:
      'Your parandi is so beautiful as I expected from you ❤️✨Every small detailing is amazing ✨✨your efforts made my day 💜and also thank you for that phone charm as a freebie 💜💜',
    tag: 'Verified Instagram DM Review',
  },
];
