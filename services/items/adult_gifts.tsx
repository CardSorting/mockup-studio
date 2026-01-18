
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const adultGiftItems: MockupItem[] = [
  // --- DRINKING & BARWARE ---
  {
    id: 'hip_flask_leather',
    label: 'Leather Flask',
    description: 'Stainless steel flask with leather wrap.',
    formatSpec: 'stainless steel hip flask with stitched leather wrapping',
    subjectNoun: 'flask',
    icon: <Icons.HipFlask />,
    category: 'Adult Gifts'
  },
  {
    id: 'hip_flask_glitter',
    label: 'Glitter Flask',
    description: 'Sparkly glitter hip flask.',
    formatSpec: 'sparkly glitter coated hip flask',
    subjectNoun: 'glitter flask',
    icon: <Icons.HipFlask />,
    category: 'Adult Gifts'
  },
  {
    id: 'hidden_flask_sunscreen',
    label: 'Sunscreen Flask',
    description: 'Flask disguised as sunscreen.',
    formatSpec: 'plastic flask designed to look like a sunscreen tube',
    subjectNoun: 'sunscreen flask',
    icon: <Icons.CosmeticTube />,
    category: 'Adult Gifts'
  },
  {
    id: 'hidden_flask_brush',
    label: 'Brush Flask',
    description: 'Flask inside a hairbrush.',
    formatSpec: 'hairbrush with a hidden liquid compartment flask',
    subjectNoun: 'hairbrush flask',
    icon: <Icons.HairBrush />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_pong_cup',
    label: 'Party Cup',
    description: 'Classic red party cup.',
    formatSpec: 'classic red plastic disposable party cup',
    subjectNoun: 'red solo cup',
    icon: <Icons.BeerPong />,
    category: 'Adult Gifts'
  },
  {
    id: 'shot_glass_tall',
    label: 'Tall Shot Glass',
    description: 'Tall shooter glass.',
    formatSpec: 'tall clear glass shooter shot glass',
    subjectNoun: 'shooter glass',
    icon: <Icons.ShotGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'shot_glass_necklace',
    label: 'Shot Necklace',
    description: 'Shot glass on beaded necklace.',
    formatSpec: 'plastic shot glass hanging on a beaded necklace',
    subjectNoun: 'shot glass necklace',
    icon: <Icons.ShotGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_bong',
    label: 'Beer Bong',
    description: 'Funnel with tube.',
    formatSpec: 'plastic funnel beer bong with tube',
    subjectNoun: 'beer bong',
    icon: <Icons.BeerBong />,
    category: 'Adult Gifts'
  },
  {
    id: 'yard_glass',
    label: 'Yard Glass',
    description: 'Tall yard-of-ale glass.',
    formatSpec: 'tall glass yard-of-ale drinking vessel with stand',
    subjectNoun: 'yard glass',
    icon: <Icons.BeerGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'boot_glass',
    label: 'Boot Glass',
    description: 'Beer glass shaped like a boot.',
    formatSpec: 'glass beer mug shaped like a boot',
    subjectNoun: 'boot glass',
    icon: <Icons.BeerGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'wine_glass_giant',
    label: 'Giant Wine Glass',
    description: 'Oversized wine glass.',
    formatSpec: 'comically large oversized wine glass',
    subjectNoun: 'giant wine glass',
    icon: <Icons.WineGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'tiki_mug',
    label: 'Tiki Mug',
    description: 'Ceramic tiki cocktail mug.',
    formatSpec: 'sculpted ceramic tiki cocktail mug',
    subjectNoun: 'tiki mug',
    icon: <Icons.CampMug />, 
    category: 'Adult Gifts'
  },
  {
    id: 'moscow_mule_mug',
    label: 'Mule Mug',
    description: 'Copper moscow mule mug.',
    formatSpec: 'hammered copper moscow mule mug',
    subjectNoun: 'copper mug',
    icon: <Icons.CampMug />,
    category: 'Adult Gifts'
  },
  {
    id: 'jello_shot_syringe',
    label: 'Jello Syringe',
    description: 'Plastic party syringe.',
    formatSpec: 'plastic syringe filled with jello shot',
    subjectNoun: 'party syringe',
    icon: <Icons.SyringeItem />,
    category: 'Adult Gifts'
  },
  {
    id: 'drinking_helmet',
    label: 'Beer Helmet',
    description: 'Helmet with drink holders.',
    formatSpec: 'plastic helmet with two beer can holders and straws',
    subjectNoun: 'beer helmet',
    icon: <Icons.Helmet />,
    category: 'Adult Gifts'
  },
  {
    id: 'shot_ski',
    label: 'Shot Ski',
    description: 'Ski with shot glass holes.',
    formatSpec: 'vintage wooden ski with glued on shot glasses',
    subjectNoun: 'shot ski',
    icon: <Icons.Snowboard />, // Similar shape
    category: 'Adult Gifts'
  },
  {
    id: 'beer_belt',
    label: 'Beer Belt',
    description: 'Belt holding 6 pack of beer.',
    formatSpec: 'fabric belt with holders for beer cans',
    subjectNoun: 'beer belt',
    icon: <Icons.FannyPack />,
    category: 'Adult Gifts'
  },
  {
    id: 'wine_condom',
    label: 'Wine Stopper',
    description: 'Novelty rubber wine stopper.',
    formatSpec: 'novelty rubber wine bottle stopper packaging',
    subjectNoun: 'wine stopper',
    icon: <Icons.Sachet />, // Fallback or new icon? Use Sachet for packaging
    category: 'Adult Gifts'
  },
  {
    id: 'shower_wine_holder',
    label: 'Shower Wine',
    description: 'Suction cup wine glass holder.',
    formatSpec: 'plastic wine glass holder suctioned to a tile wall',
    subjectNoun: 'shower wine holder',
    icon: <Icons.WineGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'chambong',
    label: 'Champagne Bong',
    description: 'Glass champagne rapid drinker.',
    formatSpec: 'curved glass champagne bong shooter',
    subjectNoun: 'champagne shooter',
    icon: <Icons.ChampagneBottle />,
    category: 'Adult Gifts'
  },
  {
    id: 'bottle_opener_credit',
    label: 'Card Opener',
    description: 'Credit card sized opener.',
    formatSpec: 'metal credit card sized bottle opener',
    subjectNoun: 'card bottle opener',
    icon: <Icons.BizCard />,
    category: 'Adult Gifts'
  },
  {
    id: 'koozie_skinny',
    label: 'Slim Koozie',
    description: 'Tall skinny can cooler.',
    formatSpec: 'tall slim foam can koozie for seltzers',
    subjectNoun: 'slim koozie',
    icon: <Icons.Koozie />,
    category: 'Adult Gifts'
  },
  
  // --- BACHELOR / BACHELORETTE ---
  {
    id: 'sash_bride',
    label: 'Bride Sash',
    description: 'Satin sash for bride.',
    formatSpec: 'satin sash with "Bride to Be" text',
    subjectNoun: 'sash',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'sash_party',
    label: 'Party Sash',
    description: 'Custom text satin sash.',
    formatSpec: 'satin party sash with custom text',
    subjectNoun: 'party sash',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'tiara_party',
    label: 'Party Tiara',
    description: 'Plastic rhinestone tiara.',
    formatSpec: 'plastic tiara with "Party" lettering',
    subjectNoun: 'party tiara',
    icon: <Icons.Sash />, // Similar category
    category: 'Adult Gifts'
  },
  {
    id: 'novelty_straws',
    label: 'Novelty Straws',
    description: 'Funny shaped drinking straws.',
    formatSpec: 'pack of silly shaped plastic drinking straws',
    subjectNoun: 'novelty straws',
    icon: <Icons.DrinkCup />, 
    category: 'Adult Gifts'
  },
  {
    id: 'pecker_whistle',
    label: 'Party Whistle',
    description: 'Novelty shape whistle.',
    formatSpec: 'pink novelty shape party whistle necklace',
    subjectNoun: 'party whistle',
    icon: <Icons.SignalHorn />,
    category: 'Adult Gifts'
  },
  {
    id: 'inflatable_doll',
    label: 'Inflatable Pal',
    description: 'Blow up gag companion.',
    formatSpec: 'blow up inflatable gag gift doll',
    subjectNoun: 'inflatable doll',
    icon: <Icons.Inflatable />,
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
    id: 'feather_boa',
    label: 'Feather Boa',
    description: 'Colorful feather scarf.',
    formatSpec: 'fluffy pink feather boa scarf',
    subjectNoun: 'feather boa',
    icon: <Icons.Sash />,
    category: 'Adult Gifts'
  },
  {
    id: 'party_hat_cone',
    label: 'Cone Hat',
    description: 'Cardboard cone party hat.',
    formatSpec: 'cardboard cone birthday party hat with elastic string',
    subjectNoun: 'party hat',
    icon: <Icons.PartyHat />,
    category: 'Adult Gifts'
  },
  {
    id: 'groom_hat',
    label: 'Groom Cap',
    description: 'Baseball cap with Groom text.',
    formatSpec: 'black baseball cap with "Groom" embroidered text',
    subjectNoun: 'groom hat',
    icon: <Icons.Cap />,
    category: 'Adult Gifts'
  },
  {
    id: 'team_bride_hat',
    label: 'Squad Hat',
    description: 'Trucker hat for party.',
    formatSpec: 'mesh trucker hat with "Team Bride" print',
    subjectNoun: 'party hat',
    icon: <Icons.TruckerHat />,
    category: 'Adult Gifts'
  },

  // --- GAMES & FUN ---
  {
    id: 'drinking_roulette',
    label: 'Shot Roulette',
    description: 'Roulette wheel drinking game.',
    formatSpec: 'drinking roulette wheel game set with shot glasses',
    subjectNoun: 'roulette game',
    icon: <Icons.BoardGame />,
    category: 'Adult Gifts'
  },
  {
    id: 'drunk_tower',
    label: 'Tipsy Tower',
    description: 'Stacking block drinking game.',
    formatSpec: 'wooden stacking block tower game with drinking instructions',
    subjectNoun: 'block game',
    icon: <Icons.ToyBlock />,
    category: 'Adult Gifts'
  },
  {
    id: 'spin_the_shot',
    label: 'Spin The Shot',
    description: 'Spinning arrow shot game.',
    formatSpec: 'spin the shot game with glass and arrow base',
    subjectNoun: 'spin the shot',
    icon: <Icons.ShotGlass />,
    category: 'Adult Gifts'
  },
  {
    id: 'novelty_cards',
    label: 'Novelty Cards',
    description: 'Deck of humor playing cards.',
    formatSpec: 'deck of novelty illustrated playing cards',
    subjectNoun: 'playing cards',
    icon: <Icons.CardDeck />,
    category: 'Adult Gifts'
  },
  {
    id: 'party_game_box',
    label: 'Party Game',
    description: 'Black box card game (Adult).',
    formatSpec: 'black box party card game for adults',
    subjectNoun: 'party game box',
    icon: <Icons.BoardGame />,
    category: 'Adult Gifts'
  },
  {
    id: 'drinking_dice',
    label: 'Drinking Dice',
    description: 'Dice with drinking actions.',
    formatSpec: 'pair of large foam dice with drinking instructions printed on sides',
    subjectNoun: 'drinking dice',
    icon: <Icons.DiceFuzzy />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_pong_table',
    label: 'Pong Table',
    description: 'Foldable beer pong table.',
    formatSpec: 'foldable beer pong table with printed graphic design',
    subjectNoun: 'beer pong table',
    icon: <Icons.TableStand />, 
    category: 'Adult Gifts'
  },
  {
    id: 'poker_chips',
    label: 'Poker Set',
    description: 'Stack of poker chips.',
    formatSpec: 'stack of casino style poker chips',
    subjectNoun: 'poker chips',
    icon: <Icons.ChallengeCoin />, // Round chip shape
    category: 'Adult Gifts'
  },
  
  // --- INFLATABLES & DECOR ---
  {
    id: 'inflatable_flamingo',
    label: 'Pool Flamingo',
    description: 'Pink flamingo pool float.',
    formatSpec: 'pink inflatable flamingo pool float',
    subjectNoun: 'inflatable flamingo',
    icon: <Icons.Inflatable />,
    category: 'Adult Gifts'
  },
  {
    id: 'inflatable_palm',
    label: 'Palm Cooler',
    description: 'Inflatable palm tree cooler.',
    formatSpec: 'inflatable palm tree drink cooler',
    subjectNoun: 'inflatable cooler',
    icon: <Icons.Inflatable />,
    category: 'Adult Gifts'
  },
  {
    id: 'foil_balloon_num',
    label: 'Number Balloon',
    description: 'Gold foil number balloon.',
    formatSpec: 'large gold foil number helium balloon',
    subjectNoun: 'foil balloon',
    icon: <Icons.Balloon />,
    category: 'Adult Gifts'
  },
  {
    id: 'balloon_arch',
    label: 'Balloon Arch',
    description: 'Garland of latex balloons.',
    formatSpec: 'balloon arch garland with assorted colors',
    subjectNoun: 'balloon arch',
    icon: <Icons.Balloon />,
    category: 'Adult Gifts'
  },
  {
    id: 'party_banner',
    label: 'Party Banner',
    description: 'Letter garland banner.',
    formatSpec: 'glittery paper letter garland party banner',
    subjectNoun: 'party banner',
    icon: <Icons.Banner />,
    category: 'Adult Gifts'
  },
  {
    id: 'bunting_flags',
    label: 'Bunting',
    description: 'Triangle flag bunting.',
    formatSpec: 'string of triangular fabric bunting flags',
    subjectNoun: 'bunting',
    icon: <Icons.Flag />,
    category: 'Adult Gifts'
  },
  {
    id: 'confetti_cannon',
    label: 'Confetti Cannon',
    description: 'Handheld party popper.',
    formatSpec: 'handheld confetti cannon tube popping',
    subjectNoun: 'confetti cannon',
    icon: <Icons.PaperTube />,
    category: 'Adult Gifts'
  },
  {
    id: 'glow_sticks',
    label: 'Glow Sticks',
    description: 'Tube of glow bracelets.',
    formatSpec: 'tube container of neon glow sticks',
    subjectNoun: 'glow sticks',
    icon: <Icons.PaperTube />,
    category: 'Adult Gifts'
  },
  {
    id: 'led_glasses',
    label: 'LED Glasses',
    description: 'Light up party glasses.',
    formatSpec: 'shutter shade glasses with LED lights',
    subjectNoun: 'LED glasses',
    icon: <Icons.GrouchoGlasses />,
    category: 'Adult Gifts'
  },
  {
    id: 'beer_goggles',
    label: 'Beer Goggles',
    description: 'Goggles imitating drunkenness.',
    formatSpec: 'plastic goggles with distorted lenses',
    subjectNoun: 'beer goggles',
    icon: <Icons.SnowGoggles />,
    category: 'Adult Gifts'
  },

  // --- 18+ & GAG GIFTS ---
  {
    id: 'old_fart_pills',
    label: 'Old Fart Pills',
    description: 'Novelty candy medicine.',
    formatSpec: 'novelty medicine bottle filled with candy labeled "Old Fart Pills"',
    subjectNoun: 'gag medicine',
    icon: <Icons.PillBottle />,
    category: 'Adult Gifts'
  },
  {
    id: 'prescription_mug_funny',
    label: 'Funny Rx Mug',
    description: 'Mug with coffee prescription.',
    formatSpec: 'coffee mug with a fake medical prescription label',
    subjectNoun: 'prescription mug',
    icon: <Icons.Mug />,
    category: 'Adult Gifts'
  },
  {
    id: 'toilet_golf',
    label: 'Toilet Golf',
    description: 'Mini golf for bathroom.',
    formatSpec: 'mini golf putter and mat set for the toilet',
    subjectNoun: 'toilet golf game',
    icon: <Icons.GolfBall />,
    category: 'Adult Gifts'
  },
  {
    id: 'potty_putter',
    label: 'Potty Putter',
    description: 'Green putting mat.',
    formatSpec: 'green felt putting mat fitting around a toilet base',
    subjectNoun: 'potty putter',
    icon: <Icons.BathMat />,
    category: 'Adult Gifts'
  },
  {
    id: 'bell_ring_sex',
    label: 'Sex Bell',
    description: 'Desk bell "Ring for Sex".',
    formatSpec: 'red metal desk bell labeled "Ring for Sex"',
    subjectNoun: 'novelty bell',
    icon: <Icons.Bell />,
    category: 'Adult Gifts'
  },
  {
    id: 'bell_ring_beer',
    label: 'Beer Bell',
    description: 'Desk bell "Ring for Beer".',
    formatSpec: 'yellow metal desk bell labeled "Ring for Beer"',
    subjectNoun: 'novelty bell',
    icon: <Icons.Bell />,
    category: 'Adult Gifts'
  },
  {
    id: 'mankini',
    label: 'Mankini',
    description: 'Neon green sling swimsuit.',
    formatSpec: 'neon green mankini swimsuit',
    subjectNoun: 'mankini',
    icon: <Icons.BabyOnePiece />, // Closest shape
    category: 'Adult Gifts'
  },
  {
    id: 'novelty_underwear',
    label: 'Candy Undies',
    description: 'Edible candy underwear.',
    formatSpec: 'edible candy necklace underwear',
    subjectNoun: 'candy underwear',
    icon: <Icons.BabyOnePiece />,
    category: 'Adult Gifts'
  },
  {
    id: 'willy_warmer',
    label: 'Willy Warmer',
    description: 'Knitted gag gift.',
    formatSpec: 'knitted wool novelty heater gag gift',
    subjectNoun: 'knitted warmer',
    icon: <Icons.Socks />,
    category: 'Adult Gifts'
  },
  {
    id: 'sexy_apron',
    label: 'Sexy Apron',
    description: 'Apron with muscle/bikini print.',
    formatSpec: 'kitchen apron printed with a muscular body',
    subjectNoun: 'novelty apron',
    icon: <Icons.Apron />,
    category: 'Adult Gifts'
  },
  {
    id: 'stress_boob',
    label: 'Stress Boob',
    description: 'Novelty shape stress ball.',
    formatSpec: 'flesh colored stress ball shaped like a breast',
    subjectNoun: 'stress ball',
    icon: <Icons.StressBall />,
    category: 'Adult Gifts'
  },
  {
    id: 'emergency_underpants',
    label: 'Emergency Pants',
    description: 'Tiny box with underpants.',
    formatSpec: 'small tin containing emergency disposable underpants',
    subjectNoun: 'gag gift tin',
    icon: <Icons.Tin />,
    category: 'Adult Gifts'
  },
  {
    id: 'sweary_coloring',
    label: 'Sweary Book',
    description: 'Adult coloring book.',
    formatSpec: 'adult coloring book cover with swear words',
    subjectNoun: 'coloring book',
    icon: <Icons.Book />,
    category: 'Adult Gifts'
  },
  {
    id: 'insult_calendar',
    label: 'Insult Calendar',
    description: 'Daily tear-off calendar.',
    formatSpec: 'daily tear-off desk calendar with insults',
    subjectNoun: 'desk calendar',
    icon: <Icons.DeskCalendar />,
    category: 'Adult Gifts'
  },
  {
    id: 'decision_dice',
    label: 'Decision Dice',
    description: 'Dice for chores/sex positions.',
    formatSpec: 'wooden dice with activities printed on sides',
    subjectNoun: 'decision dice',
    icon: <Icons.Dice />,
    category: 'Adult Gifts'
  },
  {
    id: 'scented_candle_gag',
    label: 'Gag Candle',
    description: 'Candle with funny label.',
    formatSpec: 'jar candle with a rude or funny label',
    subjectNoun: 'scented candle',
    icon: <Icons.Candle />,
    category: 'Adult Gifts'
  },
  
  // --- ACCESSORIES & MISC ---
  {
    id: 'slogan_doormat',
    label: 'Funny Doormat',
    description: 'Coir mat with slogan.',
    formatSpec: 'coir welcome mat with a funny slogan',
    subjectNoun: 'doormat',
    icon: <Icons.BathMat />,
    category: 'Adult Gifts'
  },
  {
    id: 'car_air_freshener_funny',
    label: 'Air Freshener',
    description: 'Funny face hanging freshener.',
    formatSpec: 'hanging card air freshener with a funny face',
    subjectNoun: 'air freshener',
    icon: <Icons.HangTag />,
    category: 'Adult Gifts'
  },
  {
    id: 'novelty_socks',
    label: 'Slogan Socks',
    description: 'Socks with text on bottom.',
    formatSpec: 'crew socks with "If you can read this, bring me wine" text on soles',
    subjectNoun: 'novelty socks',
    icon: <Icons.Socks />,
    category: 'Adult Gifts'
  },
  {
    id: 'toilet_paper_printed',
    label: 'Printed TP',
    description: 'Toilet paper with jokes/sudoku.',
    formatSpec: 'roll of toilet paper printed with jokes',
    subjectNoun: 'novelty toilet paper',
    icon: <Icons.BathTowel />, 
    category: 'Adult Gifts'
  },
  {
    id: 'voodoo_doll',
    label: 'Voodoo Doll',
    description: 'String doll with pins.',
    formatSpec: 'string voodoo doll with pins',
    subjectNoun: 'voodoo doll',
    icon: <Icons.TeddyBear />,
    category: 'Adult Gifts'
  },
  {
    id: 'magic_8_ball_rude',
    label: 'Rude 8 Ball',
    description: 'Magic ball with insults.',
    formatSpec: 'black magic 8 ball showing a rude prediction',
    subjectNoun: 'magic 8 ball',
    icon: <Icons.MagicBall />,
    category: 'Adult Gifts'
  },
  {
    id: 'desk_plaque',
    label: 'Desk Plaque',
    description: 'Nameplate with funny title.',
    formatSpec: 'gold and black desk nameplate with a funny job title',
    subjectNoun: 'desk nameplate',
    icon: <Icons.DoorPlate />,
    category: 'Adult Gifts'
  },
  {
    id: 'fidget_toy_adult',
    label: 'Desk Fidget',
    description: 'Metal kinetic desk toy.',
    formatSpec: 'metal kinetic desk fidget toy',
    subjectNoun: 'desk toy',
    icon: <Icons.FidgetSpinner />,
    category: 'Adult Gifts'
  },
  {
    id: 'tarot_cards',
    label: 'Tarot Deck',
    description: 'Illustrated tarot cards.',
    formatSpec: 'spread of illustrated tarot cards',
    subjectNoun: 'tarot cards',
    icon: <Icons.CardDeck />,
    category: 'Adult Gifts'
  },
  {
    id: 'ouija_board',
    label: 'Spirit Board',
    description: 'Ouija board game.',
    formatSpec: 'classic ouija spirit board with planchette',
    subjectNoun: 'ouija board',
    icon: <Icons.BoardGame />,
    category: 'Adult Gifts'
  }
];
