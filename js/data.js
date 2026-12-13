/* ==========================================================================
   JAB JAB — Structured Brand, Menu (25 Beverages) & Locations Data
   Uses all 25 Ultra HD product visuals extracted from PDF pages 13–17.
   Zero smoothie references.
   ========================================================================== */

export const MENU_CATEGORIES = [
  {
    id: 'juices',
    name: 'Cold-Pressed Juices',
    subtitle: 'Fresh · Nutritious · Natural',
    serving: '300 ml',
    priceRange: 'AED 19 – 29',
    icon: 'assets/images/icon-juices.png',
    items: [
      {
        name: 'Pure Orange',
        price: 'AED 19',
        serving: '300 ml',
        description: 'Sun-ripened Valencia oranges cold-pressed to order for bright, velvety citrus purity.',
        tags: ['100% Natural', 'Vitamin C'],
        image: 'assets/images/products/pure-orange.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Green Glow',
        price: 'AED 25',
        serving: '300 ml',
        description: 'Crisp green apple, cucumber, and baby spinach balanced for clean daily hydration.',
        tags: ['Cold-Pressed', 'No Added Sugar*'],
        image: 'assets/images/products/green-glow.jpg',
        imageFilter: 'none'
      },
      {
        name: 'ABC Glow',
        price: 'AED 24',
        serving: '300 ml',
        description: 'Earthy beetroot, sweet carrot, and crisp apple blended into a ruby-toned classic.',
        tags: ['Cold-Pressed', 'Antioxidant-Rich'],
        image: 'assets/images/products/abc-glow.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Sunshine',
        price: 'AED 25',
        serving: '300 ml',
        description: 'Golden pineapple, sweet orange, and warming fresh ginger for an uplifting citrus kick.',
        tags: ['Cold-Pressed', 'Immunity'],
        image: 'assets/images/products/sunshine.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Watermelon Rush',
        price: 'AED 22',
        serving: '300 ml',
        description: 'Chilled watermelon pressed with zesty lime and garden mint for effortless refreshment.',
        tags: ['Hydrating', 'No Added Sugar*'],
        image: 'assets/images/products/watermelon-rush.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Tropical Gold',
        price: 'AED 27',
        serving: '300 ml',
        description: 'Sweet pineapple, green grapes, and crisp red apple in a smooth tropical medley.',
        tags: ['Cold-Pressed', '100% Natural'],
        image: 'assets/images/products/tropical-gold.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Green Detox',
        price: 'AED 28',
        serving: '300 ml',
        description: 'Celery, cucumber, green apple, and fresh spinach for a crisp, revitalising botanical cleanse.',
        tags: ['Cold-Pressed', 'Low Calorie'],
        image: 'assets/images/products/green-detox.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Ruby Red',
        price: 'AED 29',
        serving: '300 ml',
        description: 'Jewel-toned pomegranate, red grapes, and beetroot crafted for rich, velvety depth.',
        tags: ['Cold-Pressed', 'Antioxidant-Rich'],
        image: 'assets/images/products/ruby-red.jpg',
        imageFilter: 'none'
      }
    ]
  },
  {
    id: 'coffees',
    name: 'Iced Coffees',
    subtitle: 'Bold · Smooth · Refreshing',
    serving: '350 ml',
    priceRange: 'AED 16 – 29',
    icon: 'assets/images/icon-coffees.png',
    items: [
      {
        name: 'Iced Americano',
        price: 'AED 16',
        serving: '350 ml',
        description: 'Double-shot specialty espresso poured over crystal ice and chilled filtered water.',
        tags: ['Specialty Beans', 'Zero Sugar'],
        image: 'assets/images/products/iced-americano.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Iced Latte',
        price: 'AED 20',
        serving: '350 ml',
        description: 'Smooth double espresso folded into chilled silky milk for an everyday classic.',
        tags: ['Specialty Beans', 'No Added Sugar*'],
        image: 'assets/images/products/iced-latte.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Spanish Latte',
        price: 'AED 24',
        serving: '350 ml',
        description: 'Rich espresso layered with velvety sweetened milk—crafted without refined sugar.',
        tags: ['Signature', 'Stevia-Sweetened*'],
        image: 'assets/images/products/spanish-latte.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Caramel Cloud',
        price: 'AED 25',
        serving: '350 ml',
        description: 'Chilled espresso topped with airy whipped cream and golden sugar-free caramel drizzle.',
        tags: ['Indulgent', 'No Added Sugar*'],
        image: 'assets/images/products/caramel-cloud.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Iced Mocha',
        price: 'AED 25',
        serving: '350 ml',
        description: 'Bold espresso and rich cocoa over ice, finished with velvety chocolate notes.',
        tags: ['Cocoa & Espresso', 'No Added Sugar*'],
        image: 'assets/images/products/iced-mocha.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Pistachio Latte',
        price: 'AED 29',
        serving: '350 ml',
        description: 'Roasted pistachio cream paired with chilled specialty espresso and crushed pistachio.',
        tags: ['Chef Signature', 'No Added Sugar*'],
        image: 'assets/images/products/pistachio-latte.jpg',
        imageFilter: 'none'
      }
    ]
  },
  {
    id: 'shakes',
    name: 'Signature Shakes',
    subtitle: 'Indulgent · No Added Sugar* · Natural Goodness',
    serving: '350 ml (Est.)',
    priceRange: 'AED 26 – 34',
    icon: 'assets/images/icon-shakes.png',
    items: [
      {
        name: 'Strawberry Bliss',
        price: 'AED 26',
        serving: '350 ml (Est.)',
        description: 'Real sun-ripened strawberries blended into a thick, creamy shake sweetened naturally with stevia.',
        tags: ['Real Fruit', 'No Added Sugar*'],
        image: 'assets/images/products/strawberry-bliss.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Mango Dream',
        price: 'AED 27',
        serving: '350 ml (Est.)',
        description: 'Velvety Alphonso-style mango whipped to creamy perfection with zero refined sugar.',
        tags: ['Real Fruit', 'No Added Sugar*'],
        image: 'assets/images/products/mango-dream.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Chocolate Crush',
        price: 'AED 27',
        serving: '350 ml (Est.)',
        description: 'Decadent dark cocoa blended with chilled milk and topped with light cacao nibs.',
        tags: ['Rich Cocoa', 'Stevia-Sweetened*'],
        image: 'assets/images/products/chocolate-crush.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Caramel Royale',
        price: 'AED 30',
        serving: '350 ml (Est.)',
        description: 'Silky salted-caramel indulgence balanced with warm vanilla notes and zero added sugar.',
        tags: ['Signature', 'No Added Sugar*'],
        image: 'assets/images/products/caramel-royale.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Pistachio Royale',
        price: 'AED 34',
        serving: '350 ml (Est.)',
        description: 'Our luxury roasted pistachio shake crowned with crushed nuts—pure natural indulgence.',
        tags: ['Luxury Blend', 'No Added Sugar*'],
        image: 'assets/images/products/pistachio-royale.jpg',
        imageFilter: 'none'
      }
    ]
  },
  {
    id: 'matcha',
    name: 'Signature Matcha',
    subtitle: 'Premium Japanese Matcha · No Added Sugar*',
    serving: '350 ml (Est.)',
    priceRange: 'AED 24 – 32',
    icon: 'assets/images/icon-juices.png',
    items: [
      {
        name: 'Classic Matcha Latte',
        price: 'AED 24',
        serving: '350 ml (Est.)',
        description: 'Ceremonial-grade Japanese matcha whisked smooth and poured over chilled milk and ice.',
        tags: ['Japanese Matcha', 'Antioxidant-Rich'],
        image: 'assets/images/products/classic-matcha-latte.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Strawberry Matcha',
        price: 'AED 28',
        serving: '350 ml (Est.)',
        description: 'Vibrant emerald matcha layered over crushed fresh strawberries and silky chilled milk.',
        tags: ['Real Strawberry', 'No Added Sugar*'],
        image: 'assets/images/products/strawberry-matcha.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Mango Matcha',
        price: 'AED 29',
        serving: '350 ml (Est.)',
        description: 'Sweet golden mango purée crowned with earthy ceremonial matcha for a tropical contrast.',
        tags: ['Real Mango', 'No Added Sugar*'],
        image: 'assets/images/products/mango-matcha.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Pistachio Matcha Royale',
        price: 'AED 32',
        serving: '350 ml (Est.)',
        description: 'Ceremonial matcha meets velvety pistachio cream and toasted pistachio crumble.',
        tags: ['Signature Royale', 'No Added Sugar*'],
        image: 'assets/images/products/pistachio-matcha-royale.jpg',
        imageFilter: 'none'
      }
    ]
  },
  {
    id: 'wellness',
    name: 'Wellness Shots',
    subtitle: 'Cold-Pressed · No Added Water · 100% Natural',
    serving: '60 ml',
    priceRange: 'AED 12 – 14',
    icon: 'assets/images/icon-juices.png',
    items: [
      {
        name: 'Ginger Zing',
        price: 'AED 12',
        serving: '60 ml',
        description: 'The fiery natural indulgence—cold-pressed ginger root, crisp green apple, and fresh lemon.',
        tags: ['60 ml Shot', 'No Added Water'],
        image: 'assets/images/products/ginger-zing.jpg',
        imageFilter: 'none'
      },
      {
        name: 'Golden Shot',
        price: 'AED 14',
        serving: '60 ml',
        description: 'The golden natural indulgence—fresh turmeric, orange, ginger, and a pinch of black pepper.',
        tags: ['60 ml Shot', 'Immunity Boost'],
        image: 'assets/images/products/golden-shot.jpg',
        imageFilter: 'none'
      }
    ]
  }
];

export const DUBAI_LOCATIONS = [
  {
    id: 'dubai-flagship',
    emirate: 'Dubai',
    name: 'Flagship Kiosk — Location To Be Announced',
    type: 'Indoor / Lifestyle Destination',
    status: 'Coming Soon',
    note: 'Launching Phase 1 in Dubai. Exact mall and promenade destination will be unveiled shortly.'
  },
  {
    id: 'dubai-beachfront',
    emirate: 'Dubai',
    name: 'Beachfront Promenade Concept',
    type: 'Outdoor Kiosk',
    status: 'In Pipeline',
    note: 'Designed for high-footfall coastal walkways and outdoor leisure districts across Dubai.'
  },
  {
    id: 'uae-expansion',
    emirate: 'UAE-Wide',
    name: 'Abu Dhabi, Sharjah & Northern Emirates',
    type: 'Phase 2 Expansion',
    status: 'Upcoming',
    note: 'Exploring premium mall, airport, and commercial hub partnerships across the UAE.'
  }
];
