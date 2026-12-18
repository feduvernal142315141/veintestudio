// English content. Same shape and keys as site.ts.

export const waDefault = 'Hi, I’d like a quote for a reel for my business.';

export const styles = [
  { img: 's1', title: 'Make them hungry', sector: 'Restaurants', alt: 'Double burger with melted cheese and steam' },
  { img: 's2', title: 'No fear of the chair', sector: 'Dental clinics', alt: 'Gloved hands holding a clear aligner' },
  { img: 's3', title: 'The house they want to see', sector: 'Real estate', alt: 'Modern house with a lit pool at dusk' },
  { img: 's4', title: 'The product, front and center', sector: 'Shops and products', alt: 'Skincare bottle surrounded by a crown of water' },
  { img: 's5', title: 'The result, at a glance', sector: 'Beauty', alt: 'Wavy chestnut hair in a salon' },
  { img: 's6', title: 'The “after” that sells', sector: 'Kitchens and baths', alt: 'Remodeled kitchen with a lit quartz island' },
];

export const anatomy = [
  { at: 0, to: 1, label: 'Hook', text: 'An image that works without sound. This is where they decide to watch.' },
  { at: 1, to: 6, label: 'Problem', text: 'What your customer already feels, shown, not explained.' },
  { at: 6, to: 15, label: 'Solution', text: 'Your product or service solving it, with something new every 2 or 3 seconds.' },
  { at: 15, to: 20, label: 'Close', text: 'Your exact logo, the offer and one single action: message or call.' },
];

export const includes = [
  { k: 'Script and hook', v: 'Three different openings for the first second. You choose one before we produce.' },
  { k: 'Image', v: '3D animation of what you sell and cinematic shots in 1080p.' },
  { k: 'Sound', v: 'Professional voice in English or Spanish, commercially licensed music and synced effects.' },
  { k: 'Formats', v: 'Vertical 9:16, square 1:1 and horizontal 16:9, with captions and cover.' },
  { k: 'Revisions', v: 'Two rounds of changes included.' },
  { k: 'License', v: 'Use it on your social media, your website and your paid ads, with no time limit.' },
];

export const plans = [
  {
    id: 'esencial',
    name: 'Essential reel',
    sub: 'One 20-second reel',
    price: 350,
    regular: 400,
    unit: '',
    features: ['3 hooks to choose from', 'Voice, music and captions', '9:16, 1:1 and 16:9 formats', '2 rounds of changes'],
    featured: false,
    wa: 'Hi, I’m interested in the Essential reel for US$350.',
  },
  {
    id: 'cortes',
    name: 'Reel + cutdowns',
    sub: '20 seconds, plus 15 and 6 second versions for ads',
    price: 480,
    regular: 550,
    unit: '',
    features: ['Everything in Essential', '15 s cutdown for ads', '6 s cutdown'],
    featured: true,
    wa: 'Hi, I’m interested in the Reel + cutdowns package for US$480.',
  },
  {
    id: 'mensual',
    name: 'Monthly pack',
    sub: '4 reels of 20 seconds per month',
    price: 1300,
    regular: null,
    unit: '/ mo',
    features: ['US$325 per reel', 'Topic calendar', 'Priority delivery'],
    featured: false,
    wa: 'Hi, I’m interested in the Monthly pack of 4 reels.',
  },
];

export const extras = [
  ['Reel made with your own photos and videos, 12 to 15 seconds', 'US$90–120'],
  ['Reel up to 15 seconds, produced by us', 'US$280'],
  ['30-second reel', 'US$520'],
  ['Version in another language (voice and captions)', 'US$120'],
  ['Extra round of changes', 'US$90'],
  ['Rush delivery in 24 hours, with materials already delivered', '+30%'],
];

export const steps = [
  { day: 'Before', title: 'You message us', text: 'Tell us what you sell and to whom. You accept the proposal, pay 50% and send us your logo and photos.' },
  { day: 'Day 1', title: 'Script and 3 hooks', text: 'You get three openings with their first frame. You pick one; the clock starts with your approval.' },
  { day: 'Days 1–3', title: 'Production', text: 'Image, voice, music and editing.' },
  { day: 'Day 3', title: 'First version', text: 'You watch the reel and ask for changes.' },
  { day: 'Days 4–5', title: 'Final delivery', text: 'Final files and payment of the remaining 50%.' },
];

export const faq = [
  ['Why are there reels at US$90 and at US$280?', 'The price depends on the production. If the reel is built from your own photos and videos, it costs between US$90 and US$120: we provide the script, on-screen text, voice, music and editing. If we create the images ourselves, with animated or 3D shots, the price starts at US$280.'],
  ['Do I have to film anything?', 'No. We only need your logo, your colors and photos of your product or your work. If you have your own videos, we can use them too.'],
  ['Do you use artificial intelligence?', 'Yes. Some images, shots and voices are created with artificial intelligence and combined with 3D animation and editing. When you post, we recommend labeling the content as AI-generated wherever the platform asks for it.'],
  ['Can I use the reel in paid ads?', 'Yes. The license covers your social media, your website and your paid ads, with no time limit.'],
  ['Do you guarantee views or sales?', 'No. We work so the reel holds attention from the first second, but reach depends on each platform and on what you invest in ads.'],
  ['How do I pay?', 'By PayPal: 50% when you approve the proposal and 50% when you receive the final reel.'],
  ['What don’t you do?', 'We don’t make up testimonials or use real patient or customer data. We also don’t include medical, legal or results claims your business can’t back up.'],
];

export const nav = [
  { href: '#portafolio', label: 'Work', img: 's1' },
  { href: '#rubros', label: 'Who it’s for', img: 's2' },
  { href: '#anatomia', label: 'Method', img: 's4' },
  { href: '#precios', label: 'Pricing', img: 's3' },
  { href: '#proceso', label: 'Process', img: 's6' },
  { href: '#preguntas', label: 'Questions', img: 's7' },
];

export const sectors = [
  { name: 'Restaurants', idea: 'The dish they crave before reading its name.', img: 's1' },
  { name: 'Dental clinics', idea: 'The treatment explained without fear.', img: 's2' },
  { name: 'Real estate', idea: 'The house told as a twenty-second story.', img: 's3' },
  { name: 'Shops and products', idea: 'Your product as the star.', img: 's4' },
  { name: 'Beauty and wellness', idea: 'The transformation, at a glance.', img: 's5' },
  { name: 'Kitchens and baths', idea: 'Before and after in three seconds.', img: 's6' },
  { name: 'Roofing and tax services', idea: 'The problem solved on camera.', img: 's3' },
  { name: 'Your business', idea: 'Tell us what you sell and we’ll propose three hooks.', img: 's7' },
];

export const why = [
  { k: 'The first second', v: 'We design the hook before anything else. If it doesn’t stop the thumb, nothing else exists.' },
  { k: 'A story, not a catalog', v: 'Problem, solution and a reason to message you today, in that order.' },
  { k: 'You see it before paying the rest', v: 'Approved script, two rounds of changes and three formats ready to post.' },
];

export const featured = [
  { id: 'veinte-presentacion', tag: 'Intro reel · 16 s · in Spanish', h: 'This is what <em>one of our reels</em> looks like.', p: 'Image, voice, music and captions made in the studio, with the same process we use for your business. Turn the sound on.', aria: 'Veinte Studio intro reel' },
  { id: 'darmas-ortodoncia', tag: 'Client · Clínica Dental D\'Armas · Orthodontics', h: 'Made for <em>a real clinic.</em>', p: 'An orthodontics reel for Clínica Dental D\'Armas. Shown with their permission. In Spanish.', aria: 'Orthodontics reel for Clínica Dental D\'Armas' },
  { id: 'brasa-norte', tag: 'Sample · Restaurant · 14 s · in Spanish', h: 'Made to <em>make you hungry.</em>', p: 'A sample reel for a grill restaurant, with a made-up brand: its own typography, its own voice and the offer in plain sight.', aria: 'Sample reel for a grill restaurant' },
  { id: 'nivel-cocinas', tag: 'Sample · Kitchens & baths · 15 s · in Spanish', h: 'From sledgehammer <em>to new kitchen.</em>', p: 'A sample reel for a remodeling company, with a made-up brand: the before, the after and the timeline in 15 seconds.', aria: 'Sample reel for a kitchen and bath remodeling company' },
  { id: 'salon-alba', tag: 'Sample · Beauty salon · 12 s · in Spanish', h: 'The result, <em>at a glance.</em>', p: 'A sample reel for a beauty salon, with a made-up brand: the change, the price and how to book in 12 seconds.', aria: 'Sample reel for a beauty salon' },
];

export const ui = {
  tagline: "Your business deserves to be seen.",
  seoTitle: "Ad reels for local businesses · Veinte Studio",
  ogAlt: "Veinte Studio: your business deserves to be seen.",
  follow: "Follow us",
  description: "Video advertising for local businesses. 15 to 30 second reels with a hook that works without sound. From US$90 with your own photos and from US$280 produced by us. Get a quote on WhatsApp.",
  marquee: ["Restaurants", "Dental", "Real estate", "Products", "Beauty", "Remodeling", "Roofing", "Tax services"],
  skip: "Skip to content",
  curtainA: "Your ad has",
  curtainB: "seconds",
  home: "home",
  quote: "Get a quote",
  openMenu: "Open menu",
  menu: "Menu",
  closeMenu: "Close menu",
  close: "Close",
  sections: "Sections",
  menuNote: "15 to 30 s reels · English and Spanish",
  quoteWa: "Get a quote on WhatsApp",
  menuFoot: "From US$90 with your photos · 3 to 5 business days",
  heroBar: "Video advertising for businesses",
  replay: "Replay intro",
  h1: "<span class=\"l\">Your business</span> <span class=\"l\">deserves to</span> <span class=\"l\"><em>be seen.</em></span>",
  heroLead: "Video advertising for local businesses. 15 to 30 second reels for Instagram, Facebook and TikTok, with a hook that works without sound.",
  seeWork: "See our work",
  taglineOther: "Tu negocio merece ser visto.",
  f1a: "From US$90",
  f1b: "With your own photos · from US$280 if we produce it all",
  f2a: "3–5 days",
  f2b: "Business days, once we have your materials",
  f3a: "3 formats",
  f3b: "9:16 · 1:1 · 16:9 included",
  f4b: "English and Spanish",
  ideaLabel: "Our idea",
  statement: "The first second decides if they watch. The other nineteen, if they message you.",
  portL: "Work",
  portH: "Every business, <em>its own look.</em>",
  portLead: "Watch our intro reel and how we treat the image in each industry.",
  featCta: "I want one like this",
  featPlay: "Play",
  rubL: "Who it’s for",
  rubH: "A different hook <em>for every business.</em>",
  rubLead: "Pick yours and we’ll send you three opening ideas.",
  metL: "Method",
  metH: "Twenty seconds, <em>four decisions.</em>",
  incL: "What you get",
  incH: "Made to sell, <em>not just</em> to look good.",
  preL: "Pricing",
  preH: "Fixed price. <em>No surprises.</em>",
  preLead: "You pay 50% when you approve the proposal and 50% when you receive the final reel.",
  recommended: "Recommended",
  perMonth: " per month",
  regularPrice: "regular price",
  wantThis: "I want this one",
  extrasCap: "Other lengths and add-ons",
  fine: "Launch prices valid until March 31, 2027 or for the first 5 clients, whichever comes first. After that the regular price, shown crossed out, applies.",
  proL: "Process",
  proH: "From idea to reel in <em>3 to 5 business days.</em>",
  proLead: "The clock starts once we have your logo, your photos and the approved hook. If that takes longer, delivery moves by the same number of days.",
  faqL: "Questions",
  faqH: "Before we <em>start.</em>",
  studioL: "The studio",
  studioH: "A small studio, <em>obsessed</em> with the first second.",
  finalL: "Shall we start?",
  finalH: "<span class=\"l\">Tell us what you sell.</span> <span class=\"l\">We’ll tell you how we’d open it.</span>",
  finalNote: "We reply the same business day.<br />Quotes are free.",
  contact: "Contact",
  paypal: "Payments via PayPal",
  remote: "100% online studio · United States, Mexico and any country",
  switchLong: "Versión en español",
  footNote: "Sample images are for demonstration and were generated with artificial intelligence.",
  backTop: "Back to top",
  view: "View",
  player: "Reel player",
  prev: "Previous reel",
  next: "Next reel",
  waPlayer: "Hi, I saw your work and I want a reel like that for my business.",
  wantOne: "I want one like this",
  langLabel: "Language",
  waSector: (name: string) => `Hi, my business is in ${name.toLowerCase()} and I’d like a quote for a reel.`,
};
