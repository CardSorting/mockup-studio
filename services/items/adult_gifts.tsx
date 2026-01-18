
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const adultGiftItems: MockupItem[] = [
  // --- NAUGHTY NOVELTIES & GAGS ---
  {
    id: 'edible_undies',
    label: 'Edible Undies',
    description: 'Candy necklace underwear.',
    formatSpec: 'candy necklace underwear',
    subjectNoun: 'candy underwear',
    icon: <Icons.BabyOnePiece />,
    category: 'Adult Gifts'
  },
  {
    id: 'willy_warmer',
    label: 'Willy Warmer',
    description: 'Knitted gag warmer.',
    formatSpec: 'knitted wool novelty heater gag gift',
    subjectNoun: 'knitted warmer',
    icon: <Icons.Socks />,
    category: 'Adult Gifts'
  },
  {
    id: 'mankini',
    label: 'Neon Mankini',
    description: 'Bright green sling swimsuit.',
    formatSpec: 'neon green mankini swimsuit',
    subjectNoun: 'mankini',
    icon: <Icons.BabyOnePiece />,
    category: 'Adult Gifts'
  },
  {
    id: 'boob_stress_ball',
    label: 'Boob Stress Ball',
    description: 'Soft squeeze toy.',
    formatSpec: 'flesh colored stress ball shaped like a breast',
    subjectNoun: 'stress ball',
    icon: <Icons.StressBall />,
    category: 'Adult Gifts'
  },
  {
    id: 'butt_stress_ball',
    label: 'Butt Stress Ball',
    description: 'Peach shaped squeeze toy.',
    formatSpec: 'peach shaped soft stress ball',
    subjectNoun: 'stress ball',
    icon: <Icons.StressBall />,
    category: 'Adult Gifts'
  },
  {
    id: 'ring_for_sex_bell',
    label: 'Sex Bell',
    description: 'Red metal desk bell.',
    formatSpec: 'red metal desk bell labeled "Ring for Sex"',
    subjectNoun: 'novelty bell',
    icon: <Icons.Bell />,
    category: 'Adult Gifts'
  },
  {
    id: 'pecker_straws',
    label: 'Pecker Straws',
    description: 'Novelty shape drinking straws.',
    formatSpec: 'pack of pink novelty shape plastic drinking straws',
    subjectNoun: 'novelty straws',
    icon: <Icons.DrinkCup />,
    category: 'Adult Gifts'
  },
  {
    id: 'condom_tin',
    label: 'Condom Tin',
    description: 'Round metal tin for protection.',
    formatSpec: 'round metal pocket tin for condoms',
    subjectNoun: 'condom tin',
    icon: <Icons.RoundTin />,
    category: 'Adult Gifts'
  },
  {
    id: 'inflatable_sheep',
    label: 'Love Sheep',
    description: 'Inflatable gag gift animal.',
    formatSpec: 'inflatable plastic sheep gag gift',
    subjectNoun: 'inflatable sheep',
    icon: <Icons.Inflatable />,
    category: 'Adult Gifts'
  },
  {
    id: 'blowup_doll_male',
    label: 'Male Doll',
    description: 'Inflatable male companion.',
    formatSpec: 'inflatable male doll gag gift',
    subjectNoun: 'inflatable doll',
    icon: <Icons.Inflatable />,
    category: 'Adult Gifts'
  },
  {
    id: 'grow_boyfriend',
    label: 'Grow a Boyfriend',
    description: 'Water expanding figure.',
    formatSpec: 'blister pack with "Grow a Boyfriend" expanding figure',
    subjectNoun: 'novelty toy',
    icon: <Icons.BlisterPack />,
    category: 'Adult Gifts'
  },
  {
    id: 'grow_girlfriend',
    label: 'Grow a Girlfriend',
    description: 'Water expanding figure.',
    formatSpec: 'blister pack with "Grow a Girlfriend" expanding figure',
    subjectNoun: 'novelty toy',
    icon: <Icons.BlisterPack />,
    category: 'Adult Gifts'
  },
  {
    id: 'pasta_shapes',
    label: 'Naughty Pasta',
    description: 'Novelty shaped dry pasta.',
    formatSpec: 'bag of novelty shaped dry pasta',
    subjectNoun: 'novelty pasta',
    icon: <Icons.GummyBear />, // Using as generic food shape
    category: 'Adult Gifts'
  },
  {
    id: 'sexy_apron_nurse',
    label: 'Nurse Apron',
    description: 'Apron with sexy nurse print.',
    formatSpec: 'kitchen apron printed with a sexy nurse body',
    subjectNoun: 'novelty apron',
    icon: <Icons.Apron />,
    category: 'Adult Gifts'
  },
  {
    id: 'sexy_apron_fireman',
    label: 'Fireman Apron',
    description: 'Apron with muscular fireman print.',
    formatSpec: 'kitchen apron printed with a muscular fireman body',
    subjectNoun: 'novelty apron',
    icon: <Icons.Apron />,
    category: 'Adult Gifts'
  },
  {
    id: 'boob_mug',
    label: 'Boob Mug',
    description: 'Ceramic mug with shape.',
    formatSpec: 'ceramic coffee mug shaped like breasts',
    subjectNoun: 'novelty mug',
    icon: <Icons.Mug />,
    category: 'Adult Gifts'
  },
  {
    id: 'fart_pills',
    label: 'Fart Pills',
    description: 'Novelty candy medicine bottle.',
    formatSpec: 'plastic medicine bottle labeled "Fart Pills"',
    subjectNoun: 'gag medicine',
    icon: <Icons.PillBottle />,
    category: 'Adult Gifts'
  },
  {
    id: 'penis_gummies',
    label: 'Pecker Gummies',
    description: 'Bag of shaped gummy candy.',
    formatSpec: 'bag of pink novelty shaped gummy candy',
    subjectNoun: 'gummy bag',
    icon: <Icons.GummyBear />,
    category: 'Adult Gifts'
  },
  {
    id: 'soap_rope',
    label: 'Soap on Rope',
    description: 'Novelty shaped soap on rope.',
    formatSpec: 'novelty shaped soap bar on a rope',
    subjectNoun: 'soap on a rope',
    icon: <Icons.SoapBar />,
    category: 'Adult Gifts'
  },
  {
    id: 'toilet_paper_money',
    label: 'Money TP',
    description: 'Toilet paper printed with cash.',
    formatSpec: 'roll of toilet paper printed with dollar bills',
    subjectNoun: 'novelty toilet paper',
    icon: <Icons.BathTowel />,
    category: 'Adult Gifts'
  },
  {
    id: 'toilet_paper_crime',
    label: 'Crime Scene TP',
    description: 'Yellow caution tape print TP.',
    formatSpec: 'roll of toilet paper printed with "DO NOT CROSS" tape',
    subjectNoun: 'novelty toilet paper',
    icon: <Icons.BathTowel />,
    category: 'Adult Gifts'
  },
  
  // --- ROMANCE & BEDROOM ---
  {
    id: 'massage_oil',
    label: 'Massage Oil',
    description: 'Bottle of scented massage oil.',
    formatSpec: 'amber plastic bottle of massage oil',
    subjectNoun: 'massage oil',
    icon: <Icons.Lotion />,
    category: 'Adult Gifts'
  },
  {
    id: 'lube_bottle',
    label: 'Lube Bottle',
    description: 'Personal lubricant pump bottle.',
    formatSpec: 'modern personal lubricant pump bottle',
    subjectNoun: 'lube bottle',
    icon: <Icons.Pump />,
    category: 'Adult Gifts'
  },
  {
    id: 'massage_candle',
    label: 'Massage Candle',
    description: 'Pourable oil candle.',
    formatSpec: 'tin container massage oil candle',
    subjectNoun: 'massage candle',
    icon: <Icons.Candle />,
    category: 'Adult Gifts'
  },
  {
    id: 'fuzzy_handcuffs',
    label: 'Fuzzy Cuffs',
    description: 'Fur lined toy handcuffs.',
    formatSpec: 'pair of pink fuzzy fur lined handcuffs',
    subjectNoun: 'fuzzy handcuffs',
    icon: <Icons.Handcuffs />,
    category: 'Adult Gifts'
  },
  {
    id: 'satin_blindfold',
    label: 'Satin Blindfold',
    description: 'Soft eye mask for play.',
    formatSpec: 'black satin ribbon blindfold eye mask',
    subjectNoun: 'blindfold',
    icon: <Icons.Blindfold />,
    category: 'Adult Gifts'
  },
  {
    id: 'feather_tickler',
    label: 'Feather Tickler',
    description: 'Tickler with handle.',
    formatSpec: 'long feather tickler with a handle',
    subjectNoun: 'feather tickler',
    icon: <Icons.Feather />,
    category: 'Adult Gifts'
  },
  {
    id: 'leather_paddle',
    label: 'Paddle',
    description: 'Faux leather paddle.',
    formatSpec: 'black faux leather paddle',
    subjectNoun: 'paddle',
    icon: <Icons.Paddle />,
    category: 'Adult Gifts'
  },
  {
    id: 'whip_toy',
    label: 'Flogger',
    description: 'Novelty tassel whip.',
    formatSpec: 'novelty tassel flogger whip',
    subjectNoun: 'whip',
    icon: <Icons.Whip />,
    category: 'Adult Gifts'
  },
  {
    id: 'kama_sutra_cards',
    label: 'Position Cards',
    description: 'Deck of position illustrations.',
    formatSpec: 'deck of illustrated Kama Sutra cards',
    subjectNoun: 'playing cards',
    icon: <Icons.CardDeck />,
    category: 'Adult Gifts'
  },
  {
    id: 'position_dice',
    label: 'Position Dice',
    description: 'Glow in dark action dice.',
    formatSpec: 'pair of glow-in-the-dark dice with actions and body parts',
    subjectNoun: 'novelty dice',
    icon: <Icons.DiceFuzzy />,
    category: 'Adult Gifts'
  },
  {
    id: 'coupon_book',
    label: 'Naughty Coupons',
    description: 'Book of romantic IOUs.',
    formatSpec: 'book of tear-out romantic coupons',
    subjectNoun: 'coupon book',
    icon: <Icons.Book />,
    category: 'Adult Gifts'
  },
  {
    id: 'body_paint',
    label: 'Body Paint',
    description: 'Jar of edible chocolate paint.',
    formatSpec: 'jar of edible chocolate body paint with brush',
    subjectNoun: 'body paint',
    icon: <Icons.Jar />,
    category: 'Adult Gifts'
  },
  {
    id: 'body_tape',
    label: 'Body Tape',
    description: 'Roll of bondage tape.',
    formatSpec: 'roll of shiny black vinyl body tape',
    subjectNoun: 'body tape',
    icon: <Icons.TapeRoll />,
    category: 'Adult Gifts'
  },
  {
    id: 'pasties',
    label: 'Nipple Pasties',
    description: 'Decorative covers.',
    formatSpec: 'pair of sequin heart nipple pasties',
    subjectNoun: 'pasties',
    icon: <Icons.Sticker />,
    category: 'Adult Gifts'
  },
  {
    id: 'pheromone_spray',
    label: 'Pheromone Spray',
    description: 'Attraction perfume.',
    formatSpec: 'small atomizer bottle of pheromone spray',
    subjectNoun: 'perfume spray',
    icon: <Icons.SprayBottle />,
    category: 'Adult Gifts'
  },
  
  // --- PARTY & DRINKING ---
  {
    id: 'beer_pong_kit',
    label: 'Strip Pong',
    description: 'Beer pong kit with dare balls.',
    formatSpec: 'beer pong kit with balls printed with dares',
    subjectNoun: 'beer pong set',
    icon: <Icons.BeerPong />,
    category: 'Adult Gifts'
  },
  {
    id: 'roulette_game',
    label: 'Shot Roulette',
    description: 'Drinking roulette wheel.',
    formatSpec: 'drinking roulette wheel game set',
    subjectNoun: 'roulette game',
    icon: <Icons.BoardGame />,
    category: 'Adult Gifts'
  },
  {
    id: 'spin_bottle',
    label: 'Spin The Bottle',
    description: 'Glass game with arrow.',
    formatSpec: 'glass spin-the-bottle game with arrow base',
    subjectNoun: 'party game',
    icon: <Icons.Beer />,
    category: 'Adult Gifts'
  },
  {
    id: 'drunk_jenga',
    label: 'Tipsy Tower',
    description: 'Stacking blocks with commands.',
    formatSpec: 'wooden stacking block tower with printed drinking commands',
    subjectNoun: 'block game',
    icon: <Icons.ToyBlock />,
    category: 'Adult Gifts'
  },
  {
    id: 'hip_flask_glitter',
    label: 'Glitter Flask',
    description: 'Sparkly hip flask.',
    formatSpec: 'sparkly glitter coated hip flask',
    subjectNoun: 'hip flask',
    icon: <Icons.HipFlask />,
    category: 'Adult Gifts'
  },
  {
    id: 'hidden_flask_brush',
    label: 'Brush Flask',
    description: 'Flask hidden in hairbrush.',
    formatSpec: 'hairbrush with a hidden liquid flask compartment',
    subjectNoun: 'hairbrush flask',
    icon: <Icons.HairBrush />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_helmet_boobs',
    label: 'Boob Helmet',
    description: 'Drinking helmet with shape.',
    formatSpec: 'pink drinking helmet shaped like breasts',
    subjectNoun: 'drinking helmet',
    icon: <Icons.Helmet />,
    category: 'Adult Gifts'
  },
  {
    id: 'shot_glass_necklace',
    label: 'Shot Necklace',
    description: 'Shot glass on beads.',
    formatSpec: 'plastic shot glass hanging on a beaded necklace',
    subjectNoun: 'shot glass necklace',
    icon: <Icons.ShotGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'yard_glass',
    label: 'Yard Glass',
    description: 'Tall novelty ale glass.',
    formatSpec: 'tall yard-of-ale drinking glass',
    subjectNoun: 'yard glass',
    icon: <Icons.BeerGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_belt',
    label: 'Beer Belt',
    description: 'Waist belt for 6-pack.',
    formatSpec: 'fabric waist belt holding 6 beer cans',
    subjectNoun: 'beer belt',
    icon: <Icons.FannyPack />,
    category: 'Adult Gifts'
  },
  {
    id: 'wine_stopper_novelty',
    label: 'Funny Stopper',
    description: 'Rubber chicken wine stopper.',
    formatSpec: 'rubber chicken head wine bottle stopper',
    subjectNoun: 'wine stopper',
    icon: <Icons.RubberChicken />,
    category: 'Adult Gifts'
  },
  {
    id: 'bottle_opener_wall',
    label: 'Wall Opener',
    description: 'Mounted opener with catcher.',
    formatSpec: 'wall mounted bottle opener with cap catcher',
    subjectNoun: 'bottle opener',
    icon: <Icons.Beer />,
    category: 'Adult Gifts'
  },
  {
    id: 'chambong',
    label: 'Champagne Bong',
    description: 'Glass shooter for champagne.',
    formatSpec: 'curved glass champagne bong shooter',
    subjectNoun: 'champagne glass',
    icon: <Icons.ChampagneBottle />,
    category: 'Adult Gifts'
  },
  {
    id: 'strip_poker_chips',
    label: 'Naughty Chips',
    description: 'Poker chips with favors.',
    formatSpec: 'stack of poker chips printed with romantic favors',
    subjectNoun: 'poker chips',
    icon: <Icons.ChallengeCoin />,
    category: 'Adult Gifts'
  },
  
  // --- BACHELORETTE / HEN ---
  {
    id: 'hen_sash',
    label: 'Bride Sash',
    description: 'Satin sash with text.',
    formatSpec: 'satin sash with "Bride to Be" text',
    subjectNoun: 'sash',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'bride_tiara',
    label: 'Willy Tiara',
    description: 'Tiara with shapes.',
    formatSpec: 'plastic tiara with small penis shapes',
    subjectNoun: 'party tiara',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'scavenger_hunt',
    label: 'Dare List',
    description: 'Bachelorette scavenger hunt card.',
    formatSpec: 'printed bachelorette party scavenger hunt list card',
    subjectNoun: 'game card',
    icon: <Icons.Card />,
    category: 'Adult Gifts'
  },
  {
    id: 'party_whistle',
    label: 'Pecker Whistle',
    description: 'Whistle necklace.',
    formatSpec: 'pink pecker shaped whistle on a string',
    subjectNoun: 'party whistle',
    icon: <Icons.SignalHorn />,
    category: 'Adult Gifts'
  },
  {
    id: 'feather_boa',
    label: 'Feather Boa',
    description: 'Fluffy pink boa.',
    formatSpec: 'fluffy pink feather boa scarf',
    subjectNoun: 'feather boa',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'veil_headband',
    label: 'Bride Veil',
    description: 'Short veil on headband.',
    formatSpec: 'short white tulle veil on a headband',
    subjectNoun: 'bridal veil',
    icon: <Icons.Headband />,
    category: 'Adult Gifts'
  },
  {
    id: 'temp_tattoos',
    label: 'Bride Tribe Tattoos',
    description: 'Gold foil temporary tattoos.',
    formatSpec: 'sheet of gold foil temporary tattoos saying "Bride Tribe"',
    subjectNoun: 'temporary tattoos',
    icon: <Icons.Sticker />,
    category: 'Adult Gifts'
  },
  {
    id: 'groom_blowup',
    label: 'Inflatable Groom',
    description: 'Blow up man in tux.',
    formatSpec: 'inflatable doll dressed in a tuxedo',
    subjectNoun: 'inflatable groom',
    icon: <Icons.Inflatable />,
    category: 'Adult Gifts'
  },
  
  // --- GAG GIFTS & MISC ---
  {
    id: 'fake_pregnancy',
    label: 'Fake Test',
    description: 'Positive pregnancy test prank.',
    formatSpec: 'fake positive pregnancy test stick',
    subjectNoun: 'pregnancy test',
    icon: <Icons.TestKit />,
    category: 'Adult Gifts'
  },
  {
    id: 'paternity_test',
    label: 'Fake Paternity',
    description: 'Joke DNA test kit box.',
    formatSpec: 'joke DNA paternity test kit box',
    subjectNoun: 'test kit',
    icon: <Icons.TestKit />,
    category: 'Adult Gifts'
  },
  {
    id: 'truck_nutz',
    label: 'Truck Balls',
    description: 'Hanging bumper accessory.',
    formatSpec: 'pair of plastic truck nutz hanging accessory',
    subjectNoun: 'truck accessory',
    icon: <Icons.Keychain />, // Close enough
    category: 'Adult Gifts'
  },
  {
    id: 'car_lashes',
    label: 'Car Lashes',
    description: 'Eyelashes for headlights.',
    formatSpec: 'black plastic eyelashes for car headlights',
    subjectNoun: 'car lashes',
    icon: <Icons.Lashes />,
    category: 'Adult Gifts'
  },
  {
    id: 'fake_poop',
    label: 'Fake Poop',
    description: 'Realistic plastic turd.',
    formatSpec: 'realistic brown plastic fake dog poop',
    subjectNoun: 'fake poop',
    icon: <Icons.FakePoop />,
    category: 'Adult Gifts'
  },
  {
    id: 'parking_ticket',
    label: 'Fake Ticket',
    description: 'Prank parking violation.',
    formatSpec: 'realistic looking fake parking ticket pad',
    subjectNoun: 'fake ticket',
    icon: <Icons.EventTicket />,
    category: 'Adult Gifts'
  },
  {
    id: 'lottery_ticket',
    label: 'Fake Lotto',
    description: 'Winner scratch card prank.',
    formatSpec: 'fake winning lottery scratch-off ticket',
    subjectNoun: 'lottery ticket',
    icon: <Icons.EventTicket />,
    category: 'Adult Gifts'
  },
  {
    id: 'bumper_sticker_rude',
    label: 'Rude Sticker',
    description: 'Offensive car bumper sticker.',
    formatSpec: 'vinyl bumper sticker with censored text',
    subjectNoun: 'bumper sticker',
    icon: <Icons.BumperSticker />,
    category: 'Adult Gifts'
  },
  {
    id: 'stash_can',
    label: 'Stash Can',
    description: 'Soda can safe.',
    formatSpec: 'soda can with screw-off top secret compartment',
    subjectNoun: 'stash can',
    icon: <Icons.SodaCan />,
    category: 'Adult Gifts'
  },
  {
    id: 'book_safe',
    label: 'Book Safe',
    description: 'Hollowed out book.',
    formatSpec: 'hardcover book with hollowed out safe inside',
    subjectNoun: 'book safe',
    icon: <Icons.Book />,
    category: 'Adult Gifts'
  },
  {
    id: 'rock_key_hider',
    label: 'Fake Rock',
    description: 'Key hider stone.',
    formatSpec: 'fake stone with key compartment underneath',
    subjectNoun: 'fake rock',
    icon: <Icons.PetBed />, // Rock-ish shape
    category: 'Adult Gifts'
  },
  {
    id: 'swear_coloring',
    label: 'Sweary Coloring',
    description: 'Adult coloring book.',
    formatSpec: 'coloring book page with floral patterns and swear words',
    subjectNoun: 'coloring book',
    icon: <Icons.Book />,
    category: 'Adult Gifts'
  },
  {
    id: 'insult_mug',
    label: 'Insult Mug',
    description: 'Mug with rude gesture.',
    formatSpec: 'coffee mug with a middle finger on the bottom',
    subjectNoun: 'novelty mug',
    icon: <Icons.Mug />,
    category: 'Adult Gifts'
  },
  {
    id: 'butt_face_soap',
    label: 'Butt Face Soap',
    description: 'Double sided soap bar.',
    formatSpec: 'soap bar with "Face" on one side and "Butt" on the other',
    subjectNoun: 'novelty soap',
    icon: <Icons.SoapBar />,
    category: 'Adult Gifts'
  },
  {
    id: 'bacon_bandages',
    label: 'Bacon Bandages',
    description: 'Meat printed adhesive strips.',
    formatSpec: 'tin of adhesive bandages printed to look like bacon',
    subjectNoun: 'novelty bandages',
    icon: <Icons.BandageRoll />,
    category: 'Adult Gifts'
  },
  {
    id: 'jesus_shave',
    label: 'Miracle Shave',
    description: 'Holy shaving cream can.',
    formatSpec: 'aerosol shaving cream can with religious parody branding',
    subjectNoun: 'shaving cream',
    icon: <Icons.SprayCan />,
    category: 'Adult Gifts'
  },
  {
    id: 'prescription_koozie',
    label: 'Prescription Koozie',
    description: 'Rx bottle can cooler.',
    formatSpec: 'foam can cooler designed to look like a prescription bottle',
    subjectNoun: 'koozie',
    icon: <Icons.Koozie />,
    category: 'Adult Gifts'
  },
  {
    id: 'wine_glass_bottle',
    label: 'Bottle Glass',
    description: 'Wine bottle with glass top.',
    formatSpec: 'wine bottle with a drinking glass top attached',
    subjectNoun: 'novelty glass',
    icon: <Icons.WineBottle />,
    category: 'Adult Gifts'
  }
];
