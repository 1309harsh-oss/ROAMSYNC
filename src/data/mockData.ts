import { Location, Place, ScamReport } from '../types';

export const locations: Location[] = [
  {
    id: 'cp',
    name: 'Connaught Place',
    subtitle: 'Connaught Place, New Delhi',
    description: 'The historic colonial heart of New Delhi, structured in grand white concentric circles (A-P blocks) with a bustling central park.',
    tags: ['Shopping', 'British Architecture', 'Food Hub', 'Concentric Circles']
  },
  {
    id: 'hkv',
    name: 'Hauz Khas Village',
    subtitle: 'Hauz Khas, South Delhi',
    description: 'An eclectic mix of a medieval reservoir fort, lush deer park, hip design boutiques, art galleries, and lakeside cafes.',
    tags: ['Historical Ruins', 'Lakeside Views', 'Hipster Cafes', 'Art Galleries']
  },
  {
    id: 'cc',
    name: 'Chandni Chowk',
    subtitle: 'Chandni Chowk, Old Delhi',
    description: 'One of India’s oldest, densest bazaars, offering intense sensory experiences, famous street food lanes, and historic Mughal monuments.',
    tags: ['Sensory Explosion', 'Mughal History', 'Famous Street Food', 'Dense Bazaars']
  }
];

export const initialPlaces: Place[] = [
  // CONNAUGHT PLACE (CP) PLACES
  {
    id: 'cp-kake-di-hatti',
    name: 'Kake Di Hatti',
    locationId: 'cp',
    category: 'food',
    priceTier: 'affordable',
    priceLabel: '₹ Affordable',
    distance: '0.5km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDYMpPZC9EdqruZ7kikYY-4b0HAeND8WXLqSRd7C_yksMt3YI2kfBuZF7Gv5wJ6L29WykidaaHps2IXT-jJisahAp7Cmzx78H5mJ-kgqXn-4LHLK_U5CpLI1IK5XtlToxMu2n_XZyI53GZ8Ns7_hdfMGJ2Xn3KXapI6z8fF8pWTeaVQMCLrGH21mhh6nkKdfHkJCGSqckyMMGK8LCQc1NYehktqhI_EfB5SBIWO30Luei875MqPO1l-',
    localVerdict: 'Authentic & Cheap',
    detailDescription: 'Legendary Punjabi eatery running since 1942, famous for its massive stuffed Naans cooked in a traditional clay tandoor. Their rich Dal Makhani and Shahi Paneer are iconic local favorites.',
    coordinate: { x: 38, y: 35 }, // X, Y coordinates as percentages (0-100) for visual map positioning
    iconName: 'verified',
    tips: [
      'Order one Naan at a time—the "Kake Size" is gigantic and feeds two people easily.',
      'Be prepared for quick service, high volume, and zero fine-dining pretension.',
      'Cash or UPI is highly preferred; cards might have a surcharge or connectivity issues.'
    ],
    safetyRating: 4.8,
    address: '641, Church Mission Road, Fatehpuri, near Connaught Place boundary, Delhi'
  },
  {
    id: 'cp-agrasen-baoli',
    name: 'Agrasen ki Baoli',
    locationId: 'cp',
    category: 'gems',
    priceTier: 'affordable',
    priceLabel: 'Free Entry',
    distance: '1.2km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBvs3nrxNzFzgG4S8jdO-eMIST7d5RUr11QlXmJNj5FVX8euBbQdlDt8JdwAHWNGtoYl0pjODmBTHTggnQWocSh9jApt72HRxW1r6DRhOzV9amNkeQSniywiuIO9L2rmAtcJrzru-e8Bn3hq-tsjffjay3bBrVudcQXEf39-Urji2yoYLVVbrJ3GLn3YtcEOiJRlaGEXVJj8bJXm5QlOTx2YZbjZupGrmaFRRNF_TEB6fUE0F3-gtaB',
    localVerdict: 'Stunning Photo Spot',
    detailDescription: 'A protected 14th-century stepwell featuring 103 stone steps leading deep into the earth. Enclosed by symmetrical brick arches, it is famous for its haunting, peaceful atmosphere right in the middle of modern high-rises.',
    coordinate: { x: 75, y: 55 },
    iconName: 'photo_camera',
    tips: [
      'Visit between 8:00 AM and 10:00 AM for soft golden lighting and empty steps.',
      'Watch your step—the ancient stone is uneven and there are no safety railings at the bottom.',
      'Avoid visiting late in the evening if you dislike bats or have superstition, as it is rumored to be haunted.'
    ],
    safetyRating: 4.5,
    address: 'Hailey Road, near Diwan Chand Imaging Centre, KG Marg, New Delhi'
  },
  {
    id: 'cp-bloomrooms',
    name: 'Bloomrooms @ Janpath',
    locationId: 'cp',
    category: 'stays',
    priceTier: 'affordable',
    priceLabel: '₹₹ Mid-Range',
    distance: '0.8km',
    image: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC3dfQ5jwGmCQNTnIKJaYBG7MxcL34HMwY9BH1UBBaUjPScc5aCL27LfsXa-Asi3fYwhECAaJ33OKK3ggmYdOVmjjX7oJY8zibCoMN861POdS-IV6zNsPHBuzuCxyAftO-sBfJmgkV5mtBZP3tjD7R_-TZhTiOkFZnczYT1cuR0yFoUjqBGisnE7o03rGJ8De3JJQZPw4Zarz_VpQF9k58GHxjEKRj-Lu8MDgJTmNLv7C_NRxKJoaRc',
    localVerdict: 'Clean & Minimalist',
    detailDescription: 'A bright, lively boutique hotel designed with clean, minimalist aesthetics featuring signature yellow & white accents. Offers supreme security, super-fast Wi-Fi, and a quiet sanctuary right in central Delhi.',
    coordinate: { x: 50, y: 82 },
    iconName: 'bed',
    tips: [
      'The in-house cafe serves excellent continental breakfasts and hygienic purified drinking water.',
      'Ask for a courtyard-facing room if you want absolute silence from Delhi’s street sirens.',
      'Superb proximity to the Janpath Metro Station makes getting around extremely affordable.'
    ],
    safetyRating: 4.9,
    address: '10, Janpath, Connaught Place, New Delhi, Delhi 110001'
  },
  {
    id: 'cp-united-coffee-house',
    name: 'United Coffee House',
    locationId: 'cp',
    category: 'food',
    priceTier: 'premium',
    priceLabel: '₹₹₹ Premium',
    distance: '0.3km',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Vintage Colonial Luxury',
    detailDescription: 'Open since 1942, this legendary grand cafe maintains its magnificent British colonial-era chandeliers, high ceilings, and tapestries. Known for exquisite Indian filter coffee, giant Keema Samosas, and timeless high-tea style.',
    coordinate: { x: 30, y: 48 },
    iconName: 'restaurant',
    tips: [
      'Try the Connoisseur Blend filter coffee and the "Cheese Balls"—their secret recipe since WWII.',
      'It is highly crowded on weekends; book a table ahead or visit at 3:30 PM for a relaxed high tea.',
      'Smart casual attire is recommended to match the vintage fine-dining atmosphere.'
    ],
    safetyRating: 4.8,
    address: 'E-15, Rajiv Chowk, Inner Circle, Block E, Connaught Place, New Delhi'
  },
  {
    id: 'cp-imperial',
    name: 'The Imperial Hotel',
    locationId: 'cp',
    category: 'stays',
    priceTier: 'premium',
    priceLabel: '₹₹₹ Luxury',
    distance: '0.9km',
    image: 'https://images.unsplash.com/photo-1566073771259-6a8506099945?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Historic British Raj Elegance',
    detailDescription: 'A world-famous 5-star museum hotel. Blends Victorian luxury, art-deco geometry, and classic Indian hospitality. It holds India’s largest repository of 19th-century historical lithographs and colonial-era portraits.',
    coordinate: { x: 45, y: 75 },
    iconName: 'hotel_class',
    tips: [
      'Visit "The Spice Route" restaurant inside—voted one of the most beautiful dining spaces globally, hand-carved in solid teak wood.',
      'The hotel is highly secure; unlicensed taxi guides are strictly banned from entering the property.',
      'Even if you aren’t staying, go for afternoon high tea at the Atrium under glass skylights.'
    ],
    safetyRating: 5.0,
    address: 'Janpath, Connaught Place, New Delhi, Delhi 110001'
  },
  {
    id: 'cp-central-park',
    name: 'Central Park View & Subway',
    locationId: 'cp',
    category: 'gems',
    priceTier: 'premium',
    priceLabel: 'Free Sunset Spot',
    distance: '0.1km',
    image: 'https://images.unsplash.com/photo-1548013146-72479768bada?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Stately & Iconic Sunset',
    detailDescription: 'A gorgeous park situated directly on top of the massive Rajiv Chowk Metro Interchange. Framed by Connaught Place’s majestic white pillars, it flies India’s giant 207-foot monumental national flag.',
    coordinate: { x: 50, y: 50 },
    iconName: 'explore',
    tips: [
      'The park is heavily patrolled and highly safe during the day, perfect for lounging and photography.',
      'Be wary of shoe-polishers or random talkative strangers near the park exits trying to scam tourists.',
      'Stand directly beneath the massive flag at twilight to watch the searchlights illuminate it.'
    ],
    safetyRating: 4.4,
    address: 'Rajiv Chowk, Central Park, Connaught Place, New Delhi'
  },

  // HAUZ KHAS VILLAGE (HKV) PLACES
  {
    id: 'hkv-ruins',
    name: 'Hauz Khas Fort & Madrasa Ruins',
    locationId: 'hkv',
    category: 'gems',
    priceTier: 'affordable',
    priceLabel: '₹ Affordable',
    distance: '0.2km',
    image: 'https://images.unsplash.com/photo-1590050752117-238cb0fb12b1?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Sunset Lake View Ruins',
    detailDescription: 'A gorgeous 14th-century complex featuring the tomb of Firoz Shah Tughlaq, a medieval Madrasa, and a stone fort overlooking a serene Royal Lake (Hauz-i-Alai). Highly popular with artists and sunset gazers.',
    coordinate: { x: 30, y: 40 },
    iconName: 'photo_camera',
    tips: [
      'Enter before 5:00 PM; the archaeological park closes promptly at dusk.',
      'Perfect spot to read a book, paint, or sit on the stone arches overlooking ducks on the lake.',
      'Keep your bags zipped—monkeys roam the upper stone structures and steal snacks.'
    ],
    safetyRating: 4.6,
    address: 'Hauz Khas Fort Road, Hauz Khas Village, New Delhi'
  },
  {
    id: 'hkv-kunzum',
    name: 'Kunzum Travel Cafe',
    locationId: 'hkv',
    category: 'food',
    priceTier: 'affordable',
    priceLabel: '₹ Pay What You Want',
    distance: '0.1km',
    image: 'https://images.unsplash.com/photo-1501339847302-ac426a4a7cbb?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Creative Traveler Haven',
    detailDescription: 'A warm, community-driven bookstore and travel café. You can buy beautiful travel books, join writer workshops, read logs from adventurers, or sit in silence enjoying coffee where you pay whatever donation you wish.',
    coordinate: { x: 52, y: 28 },
    iconName: 'verified',
    tips: [
      'Ask the staff for local travel maps—they are avid backpackers with expert regional knowledge.',
      'Sample the home-baked chocolate cookies with your black coffee.',
      'A great place to meet international travel buddies and swap Delhi survival stories.'
    ],
    safetyRating: 4.9,
    address: 'T-49, Ground Floor, Hauz Khas Village, New Delhi'
  },
  {
    id: 'hkv-social',
    name: 'Social Hauz Khas',
    locationId: 'hkv',
    category: 'food',
    priceTier: 'premium',
    priceLabel: '₹₹ Premium',
    distance: '0.2km',
    image: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Lakeside Sunset & Beats',
    detailDescription: 'The defining bar-and-workspace of South Delhi. Features industrial design with massive panoramic glass windows directly framing the Hauz Khas lake and dense tree canopies. Highly popular for food cocktails and local indie electronic music.',
    coordinate: { x: 32, y: 20 },
    iconName: 'restaurant',
    tips: [
      'Secure a "lake-view couch" early—they are usually occupied by 4:00 PM for the sunset view.',
      'Try the "Chilly Paneer" and their massive signature mocktails/cocktails served in customized glass wear.',
      'The village alleys leading to the entrance are dark at night, but the venue itself is extremely safe with tight private security.'
    ],
    safetyRating: 4.7,
    address: '9A & 12, Hauz Khas Village, New Delhi, Delhi 110016'
  },
  {
    id: 'hkv-forest-stay',
    name: 'The Rose Boutique Villa',
    locationId: 'hkv',
    category: 'stays',
    priceTier: 'premium',
    priceLabel: '₹₹₹ Premium Stay',
    distance: '0.3km',
    image: 'https://images.unsplash.com/photo-1582719508461-905c673771fd?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Forest-View Boutique Oasis',
    detailDescription: 'An elegant, high-end French boutique guesthouse boasting direct views of the ancient Hauz Khas tomb and surrounding green forests. Offers absolute serenity away from the village’s noisy club lanes.',
    coordinate: { x: 75, y: 35 },
    iconName: 'bed',
    tips: [
      'The top-floor suites feature gorgeous private balconies hanging directly over the archaeological reserve.',
      'Enjoy an artisanal French breakfast in their private sun-drenched terrace garden.',
      'Ask the host to arrange trusted airport pickups—cars can struggle to navigate the very tight village entry gate.'
    ],
    safetyRating: 4.8,
    address: 'T-40, Hauz Khas Village, New Delhi, Delhi 110016'
  },

  // CHANDNI CHOWK (CC) PLACES
  {
    id: 'cc-paranthe-gali',
    name: 'Gali Paranthe Wali',
    locationId: 'cc',
    category: 'food',
    priceTier: 'affordable',
    priceLabel: '₹ Affordable',
    distance: '0.1km',
    image: 'https://images.unsplash.com/photo-1626132647523-66f5bf380027?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Insanely Rich Flatbreads',
    detailDescription: 'A historic, legendary narrow lane dating back to the 1870s, lined with small shops deep-frying stuffed Indian flatbreads (Paranthas) in pure ghee. Stuffed with fillings ranging from potato, peas, to cashew and banana!',
    coordinate: { x: 45, y: 40 },
    iconName: 'verified',
    tips: [
      'These Paranthas are deep-fried, NOT pan-seared—prepare for a very rich, heavy meal.',
      'Babu Ram Paranthe Wala is the most authentic; look for their framed photos of celebrity visitors.',
      'Only drink bottled water here, and keep an eye on your wallet—this alley is extremely packed.'
    ],
    safetyRating: 4.0,
    address: 'Gali Paranthe Wali, Chandni Chowk, Old Delhi, Delhi 110006'
  },
  {
    id: 'cc-haveli-dharampura',
    name: 'Haveli Dharampura',
    locationId: 'cc',
    category: 'stays',
    priceTier: 'premium',
    priceLabel: '₹₹₹ restored Palace',
    distance: '0.3km',
    image: 'https://images.unsplash.com/photo-1585983225902-3bb33220fe34?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Mughal Royalty Experience',
    detailDescription: 'A award-winning restoration of a grand 200-year-old Mughal-era Haveli. Offers luxury heritage stays, fine dining, traditional Kathak classical dance, and rooftop kite flying with breathtaking views of Jama Masjid.',
    coordinate: { x: 62, y: 65 },
    iconName: 'hotel_class',
    tips: [
      'Even if you are not staying, book a "Rooftop High Tea and Kite Flying" package—highly scenic.',
      'The haveli is located deep in an incredibly dense alley. The hotel provides uniform-clad escorts with luggage carts from the main road; always call them when arriving.',
      'Highly secure sanctuary inside; the heavy wooden gate completely seals out Old Delhi’s intense noise.'
    ],
    safetyRating: 5.0,
    address: '2293, Gali Anar, Dharampura, Chandni Chowk, Old Delhi'
  },
  {
    id: 'cc-ghalib-haveli',
    name: 'Mirza Ghalib’s Haveli',
    locationId: 'cc',
    category: 'gems',
    priceTier: 'affordable',
    priceLabel: 'Free Entry',
    distance: '0.8km',
    image: 'https://images.unsplash.com/photo-1599341626473-67a967ad096c?auto=format&fit=crop&w=600&q=80',
    localVerdict: 'Poetry Heritage Shrine',
    detailDescription: 'The preserved 19th-century residence of the legendary Urdu poet Mirza Ghalib. Features grand stone arches, original hand-written poetry manuscripts, historical portraits, and a peaceful courtyard showcasing his enduring genius.',
    coordinate: { x: 25, y: 55 },
    iconName: 'museum',
    tips: [
      'Entrance is completely free, making it a wonderful hidden gem for literature lovers.',
      'Take time to read the English translations of Ghalib’s famous verses on the walls.',
      'Located in Ballimaran, a highly dense street famous for wholesale shoes—dress down and keep belongings close.'
    ],
    safetyRating: 4.3,
    address: 'Gali Qasim Jan, Ballimaran, Chandni Chowk, Old Delhi'
  }
];

export const initialScams: ScamReport[] = [
  // CONNAUGHT PLACE (CP) SCAMS
  {
    id: 'scam-cp-tourist-office',
    title: 'Paharganj Tourist Center Scam',
    locationId: 'cp',
    scamType: 'Unlicensed Guide',
    distance: '2.5km',
    description: 'Auto-rickshaw drivers and friendly strangers claim the "National Government Tourist Office" is closed due to a festival/holiday, or that your hotel has burned down. They aggressively steer you to an unlicensed private "tourist agency" to book overpriced tour packages.',
    advice: 'Never trust any guide or driver who says an office or hotel is closed. Look up directions yourself. The official DTTDC office on Janpath is always open on weekdays.',
    date: 'Updated today',
    severity: 'high'
  },
  {
    id: 'scam-cp-shoe-polish',
    title: 'Shoe-Polish Spill Trap',
    locationId: 'cp',
    scamType: 'Overpricing',
    distance: '0.2km',
    description: 'While walking in CP Inner Circle, a shoe-polisher will secretly drop black paste or animal dung onto your shoe, then politely point it out and offer to clean it. Once cleaned, they demand an extortionate rate of ₹500 to ₹1000 and threaten you.',
    advice: 'If someone points out a fresh spill on your shoe, walk away immediately. Clean it yourself in a restroom. Never let a random pavement cleaner touch your shoe.',
    date: '2 days ago',
    severity: 'medium'
  },
  {
    id: 'scam-cp-donation-monks',
    title: 'Fake Charity/Monk Donation',
    locationId: 'cp',
    scamType: 'Fake Ticket',
    distance: '0.4km',
    description: 'Scammers dressed as saffron monks or holding clipboards for "Deaf & Dumb Children Charity" approach tourists, put a flower or thread on their hand, and force them to sign a logbook demanding "mandatory" donations of ₹2000.',
    advice: 'Politely but firmly ignore them. Do not let them tie anything on your wrist. Genuine religious monks do not walk Connaught Place shopping corridors soliciting money.',
    date: '3 days ago',
    severity: 'medium'
  },

  // HAUZ KHAS VILLAGE (HKV) SCAMS
  {
    id: 'scam-hkv-valet',
    title: 'Fake Valet & Dark Lane Parking Extortion',
    locationId: 'hkv',
    scamType: 'Transport Scam',
    distance: '0.5km',
    description: 'Self-appointed parking attendants gather at the narrow village entrance, waving you down. They claim you cannot park inside and demand ₹300 upfront to take your car keys as "valet". They often park your car in illegal towing zones or pilfer items inside.',
    advice: 'Always park in the official municipal multi-level parking lot outside Hauz Khas Village. Never hand your car keys to anyone on the street without a formal printed valet ticket.',
    date: 'Updated yesterday',
    severity: 'high'
  },
  {
    id: 'scam-hkv-club-bill',
    title: 'Dating App Cafe Trap / Inflated Menu Scam',
    locationId: 'hkv',
    scamType: 'Overpricing',
    distance: '0.3km',
    description: 'A person met on a dating app insists on meeting you at a specific obscure cafe in Hauz Khas. They order expensive drinks/platters, then make an excuse (bathroom/call) and leave. The cafe hits you with a massive bill (₹20,000+) and guards block the exit.',
    advice: 'Always choose the meeting spot yourself. If a date insists on a specific hidden cafe, refuse. Never go into basement bars with no visible reviews on Google Maps.',
    date: '4 days ago',
    severity: 'high'
  },

  // CHANDNI CHOWK (CC) SCAMS
  {
    id: 'scam-cc-redfort-ticket',
    title: 'Red Fort Ticket & Guide Scam',
    locationId: 'cc',
    scamType: 'Fake Ticket',
    distance: '1.5km',
    description: 'Touts near Red Fort gates claim the physical cash ticket counters are closed and that online tickets are sold out. They offer to "sneak you in" or sell "VIP tickets" which are just printouts of cheap standard tickets sold at 10x the price.',
    advice: 'The official ticket counter has visible signs and QR codes for ASI online bookings. Buy online directly from yatra.com or ASI portal. Never buy tickets from street agents.',
    date: 'Updated today',
    severity: 'medium'
  },
  {
    id: 'scam-cc-rickshaw-loop',
    title: '₹20 Rickshaw Wholesale Shop Loop',
    locationId: 'cc',
    scamType: 'Transport Scam',
    distance: '0.6km',
    description: 'Rickshaw drivers offer to take you to all historic sights in Old Delhi for a ridiculously low price of ₹20. Instead of sights, they take you to wholesale spice/handicraft shops where you are locked in with high-pressure salespeople. The driver gets a heavy commission.',
    advice: 'Pay a fair rate (₹150-200/hr) and state clearly: "No shops, only monuments". If they stop at a shop against your will, get off and pay nothing.',
    date: '5 days ago',
    severity: 'medium'
  }
];
