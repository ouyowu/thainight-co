/**
 * Site photos. Two sources:
 * - Unsplash / Pexels: free licence, no credit required, but we credit anyway.
 *   These carry a thainight.co stamp bottom-right.
 * - Wikimedia Commons (CC BY / BY-SA): credit is required by the licence, so the
 *   photographer stays named and the href points at the file page. No stamp: the
 *   licences forbid implying the work is ours.
 */

export type Photo = {
  src: string;
  alt: string;
  credit: string;
  href: string;
};

export const photos = {
  rooftop: {
    src: "/images/rooftop.webp",
    alt: "Rooftop bar at sunset in Bangkok, city lights below the terrace",
    credit: "Florian Peeters / Unsplash",
    href: "https://unsplash.com/@fpeeters",
  },
  muayThai: {
    src: "/images/muay-thai.webp",
    alt: "Muay Thai fighters in the ring at a Bangkok stadium, crowd behind",
    credit: "Mateusz Turbiński / Pexels",
    href: "https://www.pexels.com/photo/2607922/",
  },
  cabaret: {
    src: "/images/cabaret.webp",
    alt: "Performer in a gold revue costume on stage at Alcazar Cabaret, Pattaya",
    credit: "Andyindia / Wikimedia Commons (CC BY-SA 3.0)",
    href: "https://commons.wikimedia.org/wiki/File:Alkazar_show1.jpg",
  },
  calypsoShow: {
    src: "/images/calypso-show.webp",
    alt: "Performers in red sequinned gowns on stage at Calypso Cabaret, Asiatique, Bangkok, in 2018",
    credit: "Wakorinda / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Asiatique_The_Riverfront_-_Calypso_Show01.jpg",
  },
  rajadamnernStadium: {
    src: "/images/rajadamnern-stadium.webp",
    alt: "The yellow front of Rajadamnern Stadium on Ratchadamnoen Nok Road, Bangkok, in 2022",
    credit: "DiverDave / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Rajadamnern_Stadium.jpg",
  },
  mahanakhonRooftop: {
    src: "/images/mahanakhon-rooftop.webp",
    alt: "Bangkok at night seen through the glass at the King Power Mahanakhon rooftop, with the 314 m sign, in 2024",
    credit: "Shivashanky / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:King_Power_Mahanakhon_Rooftop_View_of_Bangkok.jpg",
  },
  asiatiqueWheel: {
    src: "/images/asiatique-wheel.webp",
    alt: "The Ferris wheel at Asiatique The Riverfront beside the Chao Phraya River, Bangkok, in 2025",
    credit: "Don Ramey Logan / Wikimedia Commons (CC BY 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Asiatique_the_river_front_2025_by_Don_Ramey_Logan.jpg",
  },
  rajadamnernRing: {
    src: "/images/rajadamnern-ring.webp",
    alt: "Two fighters in a clinch on the ropes at Rajadamnern Stadium, Bangkok, photographed in 2007",
    credit: "BrokenSphere / Wikimedia Commons (CC BY 3.0)",
    href: "https://commons.wikimedia.org/wiki/File:Muay_Thai_match_at_Rajadamnern_Stadium_2007-05-20_1.JPG",
  },
  sanctuaryOfTruth: {
    src: "/images/sanctuary-of-truth-carvings.webp",
    alt: "Carved wooden figures stored in the grounds of the Sanctuary of Truth, Pattaya, in 2024",
    credit: "Mustang Joe / Wikimedia Commons (CC0)",
    href: "https://commons.wikimedia.org/wiki/File:Carvings_at_the_Sanctuary_of_Truth,_Thailand.jpg",
  },
  khaoSanSigns: {
    src: "/images/khao-san-signs.webp",
    alt: "Shop and bar signs lit up above Khao San Road, Bangkok, at night in 2009",
    credit: "Kevin Poh / Wikimedia Commons (CC BY 2.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Khao_San_Road_at_night_by_kevinpoh.jpg",
  },
  thongLoStation: {
    src: "/images/thong-lo-station.webp",
    alt: "An elevated BTS station and a main road in Bangkok seen from above at dusk",
    credit: "mohigan / Wikimedia Commons (CC BY-SA 3.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Khlong_Tan_Nuea,_Watthana,_Bangkok_10110,_Thailand_-_panoramio_(6).jpg",
  },
  silomRoad: {
    src: "/images/silom-road.webp",
    alt: "Silom Road, Bangkok, under the BTS line after rain in 2021",
    credit: "Chainwit. / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Si_Lom_Road_(Thanon_Si_Lom).jpg",
  },
  lebuaDome: {
    src: "/images/lebua-dome.webp",
    alt: "The golden dome at the top of State Tower, Bangkok, at dusk in 2007",
    credit: "César García Pont / Wikimedia Commons (CC BY 2.0)",
    href: "https://commons.wikimedia.org/wiki/File:The_Dome_Bangkok.jpg",
  },
  asokDusk: {
    src: "/images/asok-dusk.webp",
    alt: "Evening traffic on Sukhumvit Road beside BTS Asok station, Bangkok, in 2019",
    credit: "Chainwit. / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Sukhumwit_Road_with_BTS_Asok_and_Asok_Montri_Rd.jpg",
  },
  taxiMeter: {
    src: "/images/taxi-meter.webp",
    alt: "Green-and-yellow and all-yellow metered taxis parked on a Bangkok street",
    credit: "Tanawin Wichit / Unsplash",
    href: "https://unsplash.com/@rektplorer64",
  },
  khaoSan: {
    src: "/images/khao-san.webp",
    alt: "Neon bar and taco signs over the crowd on Khao San Road at night",
    credit: "Waranont (Joe) / Unsplash",
    href: "https://unsplash.com/@tricell1991",
  },
  patpong: {
    src: "/images/patpong.webp",
    alt: "Lit food stall and Thai signage on a Bangkok street at night",
    credit: "Pexels",
    href: "https://www.pexels.com/photo/12681089/",
  },
  soi11: {
    src: "/images/soi-11.webp",
    alt: "Tuk-tuks under neon signs on a Bangkok street at night",
    credit: "Mario Scheibl / Unsplash",
    href: "https://unsplash.com/@aguyonecam",
  },
  rca: {
    src: "/images/rca.webp",
    alt: "Entrance of RCA Plaza on Royal City Avenue, Bangkok",
    credit: "Globe-trotter / Wikimedia Commons (CC BY-SA 3.0)",
    href: "https://commons.wikimedia.org/wiki/File:RCA_Plaza_in_Huai_Khwang_District,_Bangkok,_Thailand.jpg",
  },
  walkingStreet: {
    src: "/images/walking-street.webp",
    alt: "Crowds on Walking Street, Pattaya, at night under shop and restaurant signs",
    credit: "Vyacheslav Argenberg / Wikimedia Commons (CC BY 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Pattaya,_Walking-Street_at_night,_Thailand.jpg",
  },
  jomtien: {
    src: "/images/jomtien.webp",
    alt: "Pattaya Bay from above: the beach road curve and hotel towers",
    credit: "Ryutaro Uozumi / Unsplash",
    href: "https://unsplash.com/@ryutarouozumi",
  },
  centralPattaya: {
    src: "/images/central-pattaya.webp",
    alt: "Pattaya hotel towers lit up at night above the bay",
    credit: "Pexels",
    href: "https://www.pexels.com/photo/30594686/",
  },
  cmSundayMarket: {
    src: "/images/cm-sunday-market.webp",
    alt: "Food stalls lit up at the Chiang Mai Sunday night market",
    credit: "Christophe95 / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Chiang_Mai_Sunday_Night_Market_3.jpg",
  },
  cmNightBazaar: {
    src: "/images/cm-night-bazaar.webp",
    alt: "Chiang Mai Night Bazaar lit up with lanterns and stall signs",
    credit: "calflier001 / Wikimedia Commons (CC BY-SA 2.0)",
    href: "https://commons.wikimedia.org/wiki/File:CHIANG_MAI_NIGHT_BAZAAR_THAILAND_FEB_2012_(6869571256).jpg",
  },
  cmNawaratBridge: {
    src: "/images/cm-nawarat-bridge.webp",
    alt: "Nawarat Bridge over the Ping River in Chiang Mai, lit at night",
    credit: "Rinto Jiang / Wikimedia Commons (public domain)",
    href: "https://commons.wikimedia.org/wiki/File:Nawarat_Bridge_1.jpg",
  },
  chaoPhrayaNight: {
    src: "/images/chao-phraya-night.webp",
    alt: "The Chao Phraya River in Bangkok at night in 2020, seen from a boat: lit cruise boats and the skyline",
    credit: "Nina R / Wikimedia Commons (CC BY 2.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Bangkok_by_night_(50714323477).jpg",
  },
  nimmanRoad: {
    src: "/images/nimman-road.webp",
    alt: "The Nimmanhaemin Road street sign at a junction in Chiang Mai, with a teak-roofed restaurant behind, December 2025",
    credit: "Setawut / Wikimedia Commons (CC BY 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Nimmanhaeminda_Road_Sign.jpg",
  },
  cicadaMarket: {
    src: "/images/cicada-market.webp",
    alt: "The Cicada Market sign in Hua Hin at dusk in June 2020, with a coupon booth and stalls under the trees behind",
    credit: "Wutthichai Charoenburi / Wikimedia Commons (CC BY 2.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Cicada_Hua_Hin_Night_Market.jpg",
  },
  chiangRaiClockTower: {
    src: "/images/chiang-rai-clock-tower.webp",
    alt: "The gold clock tower in Chiang Rai lit red and gold at night, April 2023",
    credit: "Alexey Komarov / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:New_clock_tower_of_Chiang_Rai_at_night.jpg",
  },
  haadRinAerial: {
    src: "/images/haad-rin-aerial.webp",
    alt: "Haad Rin on Koh Phangan from the air in 2010: the long white beach on the right is where the Full Moon Party is held, with the pier side on the left",
    credit: "zhaffsky / Wikimedia Commons (CC BY-SA 2.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Hat_Rin_from_above.jpg",
  },
  fullMoonPartyBeach: {
    src: "/images/full-moon-party-haad-rin.webp",
    alt: "The crowd and lit bars along Haad Rin beach during the Full Moon Party in March 2015, seen from above the sand",
    credit: "Per Meistrup / Wikimedia Commons (CC BY-SA 4.0)",
    href: "https://commons.wikimedia.org/wiki/File:Full-Moon-Party-2015_DSC03148cw.jpg",
  },
  longtailSamuiPhangan: {
    src: "/images/longtail-samui-phangan.webp",
    alt: "A long-tail boat on the water between Koh Samui and Koh Phangan in 2016, with the Haad Rin headland behind",
    credit: "Per Meistrup / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Long-tail-boat%2Bkoh-phangan_IMG_5114.jpg",
  },
  arkbarChawengNight: {
    src: "/images/arkbar-chaweng-night.webp",
    alt: "The pool bar at ARKbar Beach Club on Chaweng Beach, Koh Samui, lit blue at night under strings of flags, April 2023",
    credit: "Per Meistrup / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:ARKbar_Beach_Club_2023_IMG20230410000855_w2048.jpg",
  },
  chawengBeachDusk: {
    src: "/images/chaweng-beach-dusk.webp",
    alt: "The sea and headland off Chaweng Beach, Koh Samui, under a pink evening sky in 2016",
    credit: "Damian Moore / Wikimedia Commons (CC BY-SA 2.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Chaweng_Beach,_Koh_Samui_(27953535942).jpg",
  },
  bophutFishermansVillage: {
    src: "/images/bophut-fishermans-village.webp",
    alt: "Shophouses and guesthouses lining the beach at Fisherman’s Village, Bophut, Koh Samui, seen from the pier around 2013",
    credit: "Ralf Schmidt / Wikimedia Commons (CC BY-SA 3.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Fishermen%60s_village_-_panoramio.jpg",
  },
  yaowaratNight: {
    src: "/images/yaowarat-night.webp",
    alt: "Neon shop and hotel signs over the traffic on Yaowarat Road, Bangkok’s Chinatown, at night in May 2018",
    credit: "Christophe95 / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Yaowarat_Road_at_night.jpg",
  },
  bangTaoSunset: {
    src: "/images/bang-tao-sunset.webp",
    alt: "Sunset over the south end of Bang Tao Beach, Phuket, at low tide in October 2017",
    credit: "Anton Zelenov / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Sunset_at_Bang_Tao_beach_-_01.jpg",
  },
  karonBeach: {
    src: "/images/karon-beach.webp",
    alt: "Karon Beach, Phuket, on a hazy morning in 2015: a long empty stretch of sand with red and yellow flags",
    credit: "HutheMeow / Wikimedia Commons (CC BY-SA 4.0), cropped",
    href: "https://commons.wikimedia.org/wiki/File:Karon_beach_7.jpg",
  },
} as const satisfies Record<string, Photo>;
