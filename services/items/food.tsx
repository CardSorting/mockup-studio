import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const foodItems: MockupItem[] = [
  // --- PANTRY / CULINARY ---
  {
    id: 'spice_jar',
    label: 'Spice Jar',
    description: 'Glass spice shaker jar.',
    formatSpec: 'glass spice shaker jar with label',
    subjectNoun: 'spice jar',
    icon: <Icons.SpiceJar />,
    category: 'Bottled'
  },
  {
    id: 'honey_jar',
    label: 'Honey Jar',
    description: 'Hexagonal glass honey jar.',
    formatSpec: 'hexagonal glass honey jar',
    subjectNoun: 'honey jar',
    icon: <Icons.HoneyJar />,
    category: 'Bottled'
  },
  {
    id: 'olive_oil',
    label: 'Olive Oil',
    description: 'Tall glass olive oil bottle.',
    formatSpec: 'tall dark glass olive oil bottle',
    subjectNoun: 'olive oil bottle',
    icon: <Icons.OliveOil />,
    category: 'Bottled'
  },
  {
    id: 'hot_sauce',
    label: 'Hot Sauce',
    description: 'Glass hot sauce bottle.',
    formatSpec: 'glass hot sauce bottle with screw cap',
    subjectNoun: 'hot sauce bottle',
    icon: <Icons.HotSauce />,
    category: 'Bottled'
  },
  {
    id: 'maple_syrup',
    label: 'Maple Syrup',
    description: 'Glass syrup bottle with handle.',
    formatSpec: 'glass maple syrup bottle with small handle',
    subjectNoun: 'syrup bottle',
    icon: <Icons.OliveOil />, 
    category: 'Bottled'
  },
  {
    id: 'salad_dressing',
    label: 'Salad Dressing',
    description: 'Plastic dressing bottle.',
    formatSpec: 'plastic salad dressing bottle',
    subjectNoun: 'dressing bottle',
    icon: <Icons.PumpBottle />, 
    category: 'Bottled'
  },
  {
    id: 'bbq_sauce',
    label: 'BBQ Sauce',
    description: 'Glass barbecue sauce bottle.',
    formatSpec: 'glass barbecue sauce bottle',
    subjectNoun: 'BBQ sauce bottle',
    icon: <Icons.VitaminBottle />, 
    category: 'Bottled'
  },
  {
    id: 'tea_tin',
    label: 'Tea Tin',
    description: 'Metal loose leaf tea tin.',
    formatSpec: 'metal loose leaf tea tin container',
    subjectNoun: 'tea tin',
    icon: <Icons.TeaTin />,
    category: 'Canned'
  },
  {
    id: 'coffee_bag_bean',
    label: 'Coffee Beans',
    description: 'Gusseted coffee bean bag.',
    formatSpec: 'foil gusseted coffee bean packaging bag with valve',
    subjectNoun: 'coffee bag',
    icon: <Icons.CoffeeBag />,
    category: 'Packaging'
  },
  {
    id: 'egg_carton',
    label: 'Egg Carton',
    description: 'Pulp egg carton label.',
    formatSpec: 'fiber pulp egg carton with top label',
    subjectNoun: 'egg carton',
    icon: <Icons.EggCarton />,
    category: 'Packaging'
  },
  {
    id: 'sachet_packet',
    label: 'Sachet',
    description: 'Small condiment packet.',
    formatSpec: 'small tearing condiment sachet packet',
    subjectNoun: 'sachet',
    icon: <Icons.Sachet />,
    category: 'Packaging'
  },

  // --- CANDY ---
  {
    id: 'swirl_lollipop',
    label: 'Giant Swirl Pop',
    description: 'Large colorful swirl lollipop.',
    formatSpec: 'giant multi-colored swirl lollipop on a wooden stick with a clear plastic wrap',
    subjectNoun: 'swirl lollipop',
    icon: <Icons.SwirlPop />,
    category: 'Candy'
  },
  {
    id: 'chocolate_coins',
    label: 'Gold Coins',
    description: 'Foil-wrapped chocolate coins.',
    formatSpec: 'stack of embossed gold foil wrapped chocolate coins',
    subjectNoun: 'chocolate coins',
    icon: <Icons.ChocolateCoins />,
    category: 'Candy'
  },
  {
    id: 'candy_necklace',
    label: 'Candy Necklace',
    description: 'Wearable bead candy.',
    formatSpec: 'pastel colored bead candy necklace in a clear bag',
    subjectNoun: 'candy necklace',
    icon: <Icons.CandyNecklace />,
    category: 'Candy'
  },
  {
    id: 'novelty_dispenser',
    label: 'Candy Dispenser',
    description: 'Character head Pez-style dispenser.',
    formatSpec: 'plastic novelty candy dispenser with a character head',
    subjectNoun: 'candy dispenser',
    icon: <Icons.PezDispenser />,
    category: 'Candy'
  },
  {
    id: 'bubble_gum_tape',
    label: 'Gum Tape',
    description: 'Rolled bubble gum in a case.',
    formatSpec: 'circular plastic bubble gum tape dispenser case',
    subjectNoun: 'gum tape case',
    icon: <Icons.GumTape />,
    category: 'Candy'
  },
  {
    id: 'bulk_candy_bin',
    label: 'Bulk Candy Bin',
    description: 'Acrylic shop bin with scoop.',
    formatSpec: 'clear acrylic bulk candy store bin filled with treats and a plastic scoop',
    subjectNoun: 'candy bin',
    icon: <Icons.CandyBin />,
    category: 'Candy'
  },
  {
    id: 'candy_corn_bag',
    label: 'Candy Corn Bag',
    description: 'Bag of classic candy corn.',
    formatSpec: 'clear plastic bag filled with orange white and yellow candy corn',
    subjectNoun: 'candy corn bag',
    icon: <Icons.CandyCorn />,
    category: 'Candy'
  },
  {
    id: 'jawbreaker_giant',
    label: 'Giant Jawbreaker',
    description: 'Large Speckled hard candy.',
    formatSpec: 'large speckled spherical hard jawbreaker candy',
    subjectNoun: 'jawbreaker',
    icon: <Icons.Jawbreaker />,
    category: 'Candy'
  },
  {
    id: 'lollipop',
    label: 'Lollipop',
    description: 'Round lollipop with wrapper.',
    formatSpec: 'round lollipop with plastic wrapper packaging',
    subjectNoun: 'lollipop',
    icon: <Icons.Lollipop />,
    category: 'Candy'
  },
  {
    id: 'candy_bar',
    label: 'Chocolate Bar',
    description: 'Foil chocolate bar wrapper.',
    formatSpec: 'chocolate bar foil wrapper packaging',
    subjectNoun: 'candy bar',
    icon: <Icons.Candy />,
    category: 'Candy'
  },
  {
    id: 'gum_pack',
    label: 'Chewing Gum',
    description: 'Rectangular chewing gum pack.',
    formatSpec: 'rectangular pack of chewing gum',
    subjectNoun: 'gum pack',
    icon: <Icons.Candy />, 
    category: 'Candy'
  },
  {
    id: 'gummy_bag',
    label: 'Gummy Bears',
    description: 'Small pouch of gummy candy.',
    formatSpec: 'small plastic pouch bag of gummy bear candy',
    subjectNoun: 'gummy bag',
    icon: <Icons.GummyBear />,
    category: 'Candy'
  },
  {
    id: 'gummy_worms_bag',
    label: 'Gummy Worms',
    description: 'Bag of wiggly gummy worms.',
    formatSpec: 'plastic bag of multi-colored gummy worm candy',
    subjectNoun: 'gummy worms bag',
    icon: <Icons.GummyWorm />,
    category: 'Candy'
  },
  {
    id: 'licorice_box',
    label: 'Licorice Sticks',
    description: 'Box of black or red licorice.',
    formatSpec: 'rectangular paper box for licorice sticks',
    subjectNoun: 'licorice box',
    icon: <Icons.Licorice />,
    category: 'Candy'
  },
  {
    id: 'hard_candy_bag',
    label: 'Hard Candy Bag',
    description: 'Bag of assorted hard candies.',
    formatSpec: 'gusseted plastic candy packaging bag with a clear window',
    subjectNoun: 'candy bag',
    icon: <Icons.HardCandyBag />,
    category: 'Candy'
  },
  {
    id: 'chocolate_box_gift',
    label: 'Chocolate Box',
    description: 'Square gift box for chocolates.',
    formatSpec: 'premium square cardboard chocolate gift box with a satin ribbon',
    subjectNoun: 'chocolate box',
    icon: <Icons.ChocolateBox />,
    category: 'Candy'
  },
  {
    id: 'heart_chocolate_box',
    label: 'Heart Choco Box',
    description: 'Heart-shaped chocolate gift box.',
    formatSpec: 'red heart-shaped cardboard chocolate gift box',
    subjectNoun: 'heart chocolate box',
    icon: <Icons.ChocolateBox />,
    category: 'Candy'
  },
  {
    id: 'jelly_bean_jar',
    label: 'Jelly Bean Jar',
    description: 'Glass jar filled with jelly beans.',
    formatSpec: 'clear glass rounded candy jar filled with colorful jelly beans',
    subjectNoun: 'jelly bean jar',
    icon: <Icons.JellyBeanJar />,
    category: 'Candy'
  },
  {
    id: 'cotton_candy_tub',
    label: 'Cotton Candy Tub',
    description: 'Plastic tub of fluffy cotton candy.',
    formatSpec: 'translucent plastic cotton candy tub with a snap-on lid',
    subjectNoun: 'cotton candy tub',
    icon: <Icons.CottonCandyTub />,
    category: 'Candy'
  },
  {
    id: 'rock_candy_stick',
    label: 'Rock Candy',
    description: 'Sugar crystals on a wooden stick.',
    formatSpec: 'wooden stick with large translucent rock candy sugar crystals',
    subjectNoun: 'rock candy',
    icon: <Icons.RockCandy />,
    category: 'Candy'
  },
  {
    id: 'candy_cane',
    label: 'Candy Cane',
    description: 'Classic striped candy cane.',
    formatSpec: 'classic red and white striped candy cane in a clear plastic wrap',
    subjectNoun: 'candy cane',
    icon: <Icons.CandyCane />,
    category: 'Candy'
  },
  {
    id: 'gumball_machine',
    label: 'Gumball Machine',
    description: 'Classic desktop gumball machine.',
    formatSpec: 'classic red desktop gumball machine with a glass globe full of gumballs',
    subjectNoun: 'gumball machine',
    icon: <Icons.Gumball />,
    category: 'Candy'
  },
  {
    id: 'marshmallow_bag',
    label: 'Marshmallows',
    description: 'Bag of fluffy marshmallows.',
    formatSpec: 'plastic bag of soft white puffy marshmallows',
    subjectNoun: 'marshmallow bag',
    icon: <Icons.Marshmallow />,
    category: 'Candy'
  },
  {
    id: 'sour_belts_pack',
    label: 'Sour Belts',
    description: 'Resealable pack of sour candy belts.',
    formatSpec: 'resealable plastic pouch of multi-colored sour candy belts',
    subjectNoun: 'sour belt pouch',
    icon: <Icons.SourBelt />,
    category: 'Candy'
  },
  {
    id: 'taffy_twist',
    label: 'Taffy Wrap',
    description: 'Individual salt water taffy wrap.',
    formatSpec: 'individual piece of salt water taffy in a wax paper twist wrapper',
    subjectNoun: 'wrapped taffy',
    icon: <Icons.TaffyWrap />,
    category: 'Candy'
  },
  {
    id: 'truffle_box',
    label: 'Truffle Box',
    description: 'Fancy chocolate truffle box.',
    formatSpec: 'luxury square chocolate truffle box packaging',
    subjectNoun: 'truffle box',
    icon: <Icons.MacaronBox />, 
    category: 'Candy'
  },
  {
    id: 'mint_tin',
    label: 'Mint Tin',
    description: 'Metal mint candy tin.',
    formatSpec: 'metal hinged mint candy tin',
    subjectNoun: 'mint tin',
    icon: <Icons.Tin />,
    category: 'Candy'
  },
  {
    id: 'flow_wrap',
    label: 'Candy Wrapper',
    description: 'Shiny foil flow wrap packaging.',
    formatSpec: 'shiny foil flow wrap candy bar packaging',
    subjectNoun: 'candy wrapper',
    icon: <Icons.FlowWrap />,
    category: 'Candy'
  },

  // --- FREEZER AISLE ---
  {
    id: 'ice_cream_tub',
    label: 'Ice Cream Pint',
    description: 'Paper ice cream pint container.',
    formatSpec: 'paper ice cream pint container packaging',
    subjectNoun: 'ice cream tub',
    icon: <Icons.IceCream />,
    category: 'Freezer'
  },
  {
    id: 'frozen_pizza',
    label: 'Frozen Pizza',
    description: 'Boxed frozen pizza.',
    formatSpec: 'cardboard frozen pizza box packaging',
    subjectNoun: 'frozen pizza box',
    icon: <Icons.Pizza />,
    category: 'Freezer'
  },
  {
    id: 'frozen_meal',
    label: 'Frozen Meal',
    description: 'Rectangular frozen dinner box.',
    formatSpec: 'rectangular cardboard frozen TV dinner box',
    subjectNoun: 'frozen meal box',
    icon: <Icons.FrozenMeal />,
    category: 'Freezer'
  },
  {
    id: 'frozen_veggies',
    label: 'Veggie Bag',
    description: 'Bag of frozen vegetables.',
    formatSpec: 'plastic bag of frozen vegetables',
    subjectNoun: 'frozen veggie bag',
    icon: <Icons.ChipsBag />, 
    category: 'Freezer'
  },
  {
    id: 'popsicle_box',
    label: 'Popsicle Box',
    description: 'Box of ice pops.',
    formatSpec: 'retail cardboard box for ice cream bars',
    subjectNoun: 'popsicle box',
    icon: <Icons.Box />,
    category: 'Freezer'
  },
  {
    id: 'yogurt_cup',
    label: 'Yogurt Cup',
    description: 'Plastic yogurt cup.',
    formatSpec: 'plastic yogurt cup with foil lid',
    subjectNoun: 'yogurt cup',
    icon: <Icons.YogurtCup />,
    category: 'Freezer'
  },

  // --- CANNED AISLE ---
  {
    id: 'soup_can',
    label: 'Soup Can',
    description: 'Standard metal soup can.',
    formatSpec: 'standard metal soup can with paper label',
    subjectNoun: 'soup can',
    icon: <Icons.SoupCan />,
    category: 'Canned'
  },
  {
    id: 'tuna_can',
    label: 'Tuna Can',
    description: 'Short metal tuna fish can.',
    formatSpec: 'short round metal tuna fish can',
    subjectNoun: 'tuna can',
    icon: <Icons.Tin />,
    category: 'Canned'
  },
  {
    id: 'sardine_tin',
    label: 'Sardine Tin',
    description: 'Rectangular sardine tin with tab.',
    formatSpec: 'rectangular metal sardine tin with pull tab',
    subjectNoun: 'sardine tin',
    icon: <Icons.SardineTin />,
    category: 'Canned'
  },
  {
    id: 'mason_jar',
    label: 'Mason Jar',
    description: 'Glass jar for jams or pickles.',
    formatSpec: 'glass mason jar with metal screw lid',
    subjectNoun: 'mason jar',
    icon: <Icons.MasonJar />,
    category: 'Canned'
  },
  {
    id: 'spam_tin',
    label: 'Luncheon Meat',
    description: 'Rectangular luncheon meat tin.',
    formatSpec: 'rectangular metal luncheon meat tin',
    subjectNoun: 'meat tin',
    icon: <Icons.Tin />,
    category: 'Canned'
  },

  // --- SNACK AISLE ---
  {
    id: 'chips_bag',
    label: 'Chips Bag',
    description: 'Foil snack chips bag.',
    formatSpec: 'crinkled foil snack chips bag',
    subjectNoun: 'chips bag',
    icon: <Icons.ChipsBag />,
    category: 'Snacks'
  },
  {
    id: 'cereal_box',
    label: 'Cereal Box',
    description: 'Standard cardboard cereal box.',
    formatSpec: 'standard cardboard cereal box packaging',
    subjectNoun: 'cereal box',
    icon: <Icons.CerealBox />,
    category: 'Snacks'
  },
  {
    id: 'cracker_box',
    label: 'Cracker Box',
    description: 'Rectangular cracker box.',
    formatSpec: 'rectangular cardboard cracker box',
    subjectNoun: 'cracker box',
    icon: <Icons.CrackerBox />,
    category: 'Snacks'
  },
  {
    id: 'granola_bar',
    label: 'Granola Bar',
    description: 'Single granola bar wrapper.',
    formatSpec: 'foil wrapper for a granola bar',
    subjectNoun: 'granola bar',
    icon: <Icons.Granola />,
    category: 'Snacks'
  },
  {
    id: 'popcorn_bucket',
    label: 'Popcorn',
    description: 'Paper popcorn bucket.',
    formatSpec: 'paper movie theater popcorn bucket',
    subjectNoun: 'popcorn bucket',
    icon: <Icons.Popcorn />,
    category: 'Snacks'
  },
  {
    id: 'beef_jerky',
    label: 'Beef Jerky',
    description: 'Resealable jerky bag.',
    formatSpec: 'plastic resealable beef jerky bag',
    subjectNoun: 'jerky bag',
    icon: <Icons.CoffeeBag />, 
    category: 'Snacks'
  },
  {
    id: 'burger_box',
    label: 'Burger Box',
    description: 'Paperboard clamshell burger box.',
    formatSpec: 'closed paperboard clam-shell burger box',
    subjectNoun: 'burger box',
    icon: <Icons.BurgerBox />,
    category: 'Snacks'
  },
  {
    id: 'takeout_box',
    label: 'Takeout Box',
    description: 'Paper food takeout container.',
    formatSpec: 'paper takeout food box container',
    subjectNoun: 'takeout box',
    icon: <Icons.TakeoutBox />,
    category: 'Snacks'
  },
  {
    id: 'noodle_box',
    label: 'Noodle Box',
    description: 'Paper takeout noodle pail.',
    formatSpec: 'paper takeout noodle pail box',
    subjectNoun: 'noodle box',
    icon: <Icons.NoodleBox />,
    category: 'Snacks'
  },
  {
    id: 'sushi_tray',
    label: 'Sushi Tray',
    description: 'Plastic sushi takeout tray.',
    formatSpec: 'plastic sushi takeout tray with clear lid',
    subjectNoun: 'sushi tray',
    icon: <Icons.SushiTray />,
    category: 'Snacks'
  },
  {
    id: 'pizza_box_open',
    label: 'Pizza Box (Open)',
    description: 'Open pizza box showing lid branding.',
    formatSpec: 'open cardboard pizza box showing the inner lid branding and grease resistant liner',
    subjectNoun: 'pizza box',
    icon: <Icons.PizzaBoxOpen />,
    category: 'Snacks'
  },
  {
    id: 'sandwich_wrap',
    label: 'Deli Wrap',
    description: 'Deli sandwich paper wrap.',
    formatSpec: 'deli sandwich wrapped in printed greaseproof paper',
    subjectNoun: 'sandwich wrap',
    icon: <Icons.SandwichWrap />,
    category: 'Snacks'
  }
];