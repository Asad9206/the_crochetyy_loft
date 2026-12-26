/**
 * Official configuration for The Crochetyy Loft.
 *
 * All links and content below are sourced directly from the supplied
 * business assets (`important links and meassages.txt`, `instapage.jpeg`,
 * `logo.png`, `instagram qr.png`, and `reviews/`).
 *
 * TO ENABLE DIRECT WHATSAPP CHAT:
 * Enter the official WhatsApp number (with country code, digits only,
 * e.g. "919876543210") in `whatsappNumber` below. Every order & custom
 * enquiry button will automatically switch to direct `https://wa.me/...` links.
 */

export const siteConfig = {
  brandName: 'The Crochetyy Loft',
  tagline: 'Crocheted With Love',
  established: '2023',
  location: 'Kolkata, India',
  shipping: 'Pan India',
  orderNote: 'Prepaid orders only · DM to order',
  founderName: 'Iqra',
  founderHandle: '@iqra.siddique.3',
  founderInstagramUrl: 'https://www.instagram.com/iqra.siddique.3?bqrl=Nm4zZ21ub21zaG1w',
  instagramHandle: '@the_crochetyy_loft',
  instagramUrl: 'https://www.instagram.com/the_crochetyy_loft/',
  instagramShareUrl: 'https://www.instagram.com/the_crochetyy_loft?evlk=MTE1bjF4N2d6enl0Yg==',
  googleUrl:
    'https://www.google.com/search?q=the_crochetyy_loft+instagram&sca_esv=77e3728c696292f4&sxsrf=AKL5yDj1RlIyATdfwtOsZaqmg6MI58FnOg%3A1798321607873&ei=xzUwa9DqNNmf4-EPzszu2Qo&biw=1536&bih=730&uact=5&oq=the_crochetyy_loft+instagram&gs_lp=Egxnd3Mtd2l6LXNlcnAiHHRoZV9jcm9jaGV0eXlfbG9mdCBpbnN0YWdyYW0yBxAhGAoYoAFIrBNQrgVYoBFwAXgAkAEAmAGbAaABkAmqAQQwLjEwuAEDyAEA-AEBmAILoAK5CcICCRAAGB4YDRiwA8ICDhAAGIAEGIoFGIYDGLADwgILEAAYgAQYogQYsAPCAggQABjvBRiwA8ICBhAAGB4YDcICCxAAGIAEGIoFGIYDwgIIEAAYgAQYogTCAgUQABjvBcICBBAhGBWYAwDiAwUSATEgQIgGAZAGB5IHBDEuMTCgB_sjsgcEMC4xMLgHswnCBwUwLjguM8gHFIAIAQ&sclient=gws-wiz-serp',

  /**
   * Leave empty until the official WhatsApp number is supplied.
   * Do NOT add a fake or placeholder phone number.
   */
  whatsappNumber: '',

  assets: {
    logo: '/images/logo.png',
    instagramQr: '/images/instagram-qr.png',
    founderPhoto: '/images/founder-iqra.webp',
    heroPoster: '/images/hero-poster.webp',
    crochetFlatlay: '/images/crochet-world-flatlay.webp',
    instagramPreview: '/images/instagram-preview.webp',
  },

  navLinks: [
    { label: 'Home', href: '#home' },
    { label: 'Shop', href: '#shop' },
    { label: 'Collections', href: '#collections' },
    { label: 'Custom Orders', href: '#custom-orders' },
    { label: 'Our Story', href: '#our-story' },
    { label: 'Contact', href: '#contact' },
  ],

  /**
   * Official achievements supplied in the project brief and founder document.
   * No additional statistics are invented.
   */
  achievements: [
    { value: 150, suffix: '+', label: 'Happy Orders Completed', isNumeric: true },
    { value: 99, suffix: '%', label: 'Positive Customer Reviews', isNumeric: true },
    { value: 100, suffix: '%', label: 'Handmade With Love', isNumeric: true },
    { value: 0, display: 'PAN INDIA', label: 'Delivery Available', isNumeric: false },
  ],

  /**
   * Complete verbatim Founder Story from `important links and meassages.txt`.
   * Do NOT shorten, paraphrase, or modify.
   */
  founderStory: {
    introParagraphs: [
      "Hi everyone, I'm Iqra! , a dreamer, and the girl behind The Crochetyy Loft (estd since-2023). What started as a little passion for turning yarn into something beautiful has slowly grown into a dream that is now reaching people's hearts and homes.",
      "Balancing school, studies, customer conversations, and business responsibilities isn't always easy, but every order reminds me why I started. Seeing someone smile over something I've personally created is a feeling I wouldn't trade for anything.",
      "Today, I'm incredibly proud that our little venture has grown into a community of happy customers!",
    ],
    specialHeading: 'What Makes The Crochetyy Loft Special? 🎀',
    specialPoints: [
      '♡ 150+ Orders Successfully Delivered – A little dream trusted by 150+ orders and counting.',
      '♡ 99% Positive Customer Reviews – Your happiness and satisfaction mean everything to us.',
      '♡ 100% Handmade with Love – Every creation carries time, patience, creativity, and a personal touch.',
      '♡ Made Just for You,starting just at rs 59/- – Customized creations designed around your ideas, preferences, colours, and style.',
      '♡ Something for Everyone – From crochet keychains, aesthetic bags, phone covers and hair clips to adorable accessories and more.',
      "♡ Cute Doesn't Have to Be Expensive – Unique, beautiful and thoughtful creations at pocket-friendly prices.(range rs 59-199)",
      "♡ Perfect for Every Occasion – Birthdays, anniversaries, friendship surprises, Valentine's Day, or simply a little treat for yourself.",
      '♡ Your Ideas, Our Creativity – Have a reference picture or a unique design in mind? Let\'s discuss it and bring your vision to life!',
      "♡ A Personal Shopping Experience – We're always happy to answer your questions, discuss custom orders, and help you find something special.",
      '♡ Delivery PAN india , wishing you hapy shopping.',
    ],
    closingHeading: 'A Little Message from Me ♡',
    closingParagraphs: [
      "Every order you place means more to me than just a sale. It's someone trusting my creativity, supporting a young girl's dream, and becoming a small part of my journey.",
      "So, whether you're planning a surprise for your girlfriend, boyfriend, best friend, or simply treating yourself, I'd love to create something special for you.",
      "Don't just scroll past your next favourite handmade treasure. Drop us a message, share your idea, ask for prices, or simply say hello!",
    ],
    signOff: 'With lots of love and yarn,',
    signOffName: 'Iqra',
    signOffRole: 'Founder, The Crochetyy Loft ♡',
  },

  /**
   * Verbatim personalized invite from the founder (`important links and meassages.txt`).
   */
  founderInvite: {
    heading: 'A Little Something for Someone Special? ♡',
    paragraphs: [
      "Looking for a gift that's cute, thoughtful, useful, and doesn't cost a fortune? Well, you've just found your little happy place! 🎀",
      "At The Crochetyy Loft, we turn simple yarn into adorable little things made with love. From customized keychains, aesthetic bags, phone covers and hair accessories to cute hair clips and so much more, there's something for every mood and every occasion!",
      'Want to surprise your girlfriend, boyfriend, best friend, or someone who simply means the world to you? Or maybe treat yourself to something special? Why settle for ordinary when you can gift something handmade and personal?',
      'And the best part? Beautiful handmade creations at pocket-friendly prices!',
      "Have an idea in mind? Don't hesitate to DM us! Tell us what you're looking for, and let's create something special together. Even if you're just curious about the prices, we're always happy to chat!",
      'Your next favourite little thing might be just one message away. ♡',
    ],
  },
} as const;

export function buildWhatsAppUrl(message: string): string | null {
  const digits = siteConfig.whatsappNumber.replace(/\D/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
