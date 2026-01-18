
import React from 'react';
import { MockupItem } from '../../types';
import { Icons } from '../../components/MockupIcons';

export const fastfoodItems: MockupItem[] = [
  {
    id: 'burger_wrap',
    label: 'Burger Wrapper',
    description: 'Foil burger wrapper.',
    formatSpec: 'foil burger wrapper packaging with a cheeseburger inside',
    subjectNoun: 'burger wrapper',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'burger_box_clamshell',
    label: 'Burger Box',
    description: 'Paperboard clamshell box.',
    formatSpec: 'closed paperboard burger clamshell box',
    subjectNoun: 'burger box',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'chicken_sandwich_bag',
    label: 'Sandwich Bag',
    description: 'Foil lined sandwich bag.',
    formatSpec: 'foil lined paper bag for hot chicken sandwich',
    subjectNoun: 'sandwich bag',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'nugget_box',
    label: 'Nugget Box',
    description: 'Rectangular nugget carton.',
    formatSpec: 'open rectangular cardboard chicken nugget box',
    subjectNoun: 'nugget box',
    icon: <Icons.NuggetBox />,
    category: 'FastFood'
  },
  {
    id: 'chicken_bucket',
    label: 'Chicken Bucket',
    description: 'Paper bucket for fried chicken.',
    formatSpec: 'large paper bucket for fried chicken',
    subjectNoun: 'chicken bucket',
    icon: <Icons.ChickenBucket />,
    category: 'FastFood'
  },
  {
    id: 'fry_carton',
    label: 'Fry Carton',
    description: 'Red paper fry scoop.',
    formatSpec: 'red paperboard french fry scoop carton filled with fries',
    subjectNoun: 'fry carton',
    icon: <Icons.Fries />,
    category: 'FastFood'
  },
  {
    id: 'fry_bag',
    label: 'Fry Bag',
    description: 'Small paper fry bag.',
    formatSpec: 'small white paper french fry bag',
    subjectNoun: 'fry bag',
    icon: <Icons.FryBag />,
    category: 'FastFood'
  },
  {
    id: 'onion_ring_box',
    label: 'Onion Ring Box',
    description: 'Wide snack box.',
    formatSpec: 'wide paperboard snack box for onion rings',
    subjectNoun: 'snack box',
    icon: <Icons.ChickenBucket />,
    category: 'FastFood'
  },
  {
    id: 'hot_dog_boat',
    label: 'Hot Dog Boat',
    description: 'Paper food boat.',
    formatSpec: 'paper food tray boat holding a hot dog',
    subjectNoun: 'hot dog tray',
    icon: <Icons.HotDog />,
    category: 'FastFood'
  },
  {
    id: 'corn_dog',
    label: 'Corn Dog',
    description: 'Corn dog on a stick.',
    formatSpec: 'corn dog on a wooden stick',
    subjectNoun: 'corn dog',
    icon: <Icons.CornDog />,
    category: 'FastFood'
  },
  {
    id: 'pizza_slice_tray',
    label: 'Pizza Slice Tray',
    description: 'Triangular paper plate.',
    formatSpec: 'triangular paper plate holding a slice of pepperoni pizza',
    subjectNoun: 'pizza slice',
    icon: <Icons.PizzaSlice />,
    category: 'FastFood'
  },
  {
    id: 'pizza_box_whole',
    label: 'Pizza Box',
    description: 'Closed pizza delivery box.',
    formatSpec: 'closed cardboard pizza delivery box',
    subjectNoun: 'pizza box',
    icon: <Icons.PizzaBox />,
    category: 'FastFood'
  },
  {
    id: 'taco_shell',
    label: 'Hard Taco',
    description: 'Hard shell taco.',
    formatSpec: 'hard shell corn taco filled with meat and lettuce',
    subjectNoun: 'taco',
    icon: <Icons.Taco />,
    category: 'FastFood'
  },
  {
    id: 'soft_taco_wrap',
    label: 'Soft Taco Wrap',
    description: 'Foil wrapper for soft taco.',
    formatSpec: 'foil wrapper for a soft flour taco',
    subjectNoun: 'taco wrapper',
    icon: <Icons.Wrap />,
    category: 'FastFood'
  },
  {
    id: 'burrito_foil',
    label: 'Burrito Foil',
    description: 'Standing foil-wrapped burrito.',
    formatSpec: 'standing foil-wrapped burrito',
    subjectNoun: 'burrito',
    icon: <Icons.Burrito />,
    category: 'FastFood'
  },
  {
    id: 'burrito_bowl',
    label: 'Burrito Bowl',
    description: 'Oval bowl with lid.',
    formatSpec: 'oval paper fiber burrito bowl with clear plastic lid',
    subjectNoun: 'burrito bowl',
    icon: <Icons.Bowl />,
    category: 'FastFood'
  },
  {
    id: 'nachos_tray',
    label: 'Nachos Tray',
    description: 'Plastic tray with cheese compartment.',
    formatSpec: 'clear plastic nachos tray with cheese dip compartment',
    subjectNoun: 'nachos tray',
    icon: <Icons.Basket />,
    category: 'FastFood'
  },
  {
    id: 'quesadilla_box',
    label: 'Quesadilla Box',
    description: 'Flat triangular box.',
    formatSpec: 'flat triangular box for quesadilla',
    subjectNoun: 'quesadilla box',
    icon: <Icons.PizzaBox />,
    category: 'FastFood'
  },
  {
    id: 'sub_wrap',
    label: 'Sub Wrap',
    description: 'Paper sub sandwich wrap.',
    formatSpec: 'paper deli wrap for a long submarine sandwich',
    subjectNoun: 'sub wrap',
    icon: <Icons.SubSandwich />,
    category: 'FastFood'
  },
  {
    id: 'gyro_wrap',
    label: 'Gyro Wrap',
    description: 'Pita sandwich in foil.',
    formatSpec: 'gyro pita sandwich wrapped in foil paper',
    subjectNoun: 'gyro',
    icon: <Icons.Wrap />,
    category: 'FastFood'
  },
  {
    id: 'kebab_box',
    label: 'Kebab Box',
    description: 'Tall open kebab box.',
    formatSpec: 'tall open cardboard box for doner kebab',
    subjectNoun: 'kebab box',
    icon: <Icons.NoodlePail />,
    category: 'FastFood'
  },
  {
    id: 'chinese_pail',
    label: 'Noodle Pail',
    description: 'Folded paper takeout pail.',
    formatSpec: 'folded paper takeout noodle pail with wire handle',
    subjectNoun: 'takeout pail',
    icon: <Icons.NoodlePail />,
    category: 'FastFood'
  },
  {
    id: 'egg_roll_bag',
    label: 'Egg Roll Bag',
    description: 'Small wax paper bag.',
    formatSpec: 'small wax paper bag for egg rolls',
    subjectNoun: 'egg roll bag',
    icon: <Icons.FryBag />,
    category: 'FastFood'
  },
  {
    id: 'sushi_tray_plastic',
    label: 'Sushi Tray',
    description: 'Black plastic tray with lid.',
    formatSpec: 'black plastic sushi takeout tray with clear lid',
    subjectNoun: 'sushi tray',
    icon: <Icons.Sushi />,
    category: 'FastFood'
  },
  {
    id: 'bento_box',
    label: 'Bento Box',
    description: 'Compartment bento container.',
    formatSpec: 'black and red lacquered bento box with compartments',
    subjectNoun: 'bento box',
    icon: <Icons.Sushi />,
    category: 'FastFood'
  },
  {
    id: 'ramen_bowl_paper',
    label: 'Ramen Bowl',
    description: 'Paper noodle bowl with lid.',
    formatSpec: 'large paper noodle bowl with plastic lid',
    subjectNoun: 'ramen bowl',
    icon: <Icons.Bowl />,
    category: 'FastFood'
  },
  {
    id: 'salad_bowl_plastic',
    label: 'Salad Bowl',
    description: 'Clear plastic salad bowl.',
    formatSpec: 'clear plastic disposable salad bowl with lid',
    subjectNoun: 'salad bowl',
    icon: <Icons.Bowl />,
    category: 'FastFood'
  },
  {
    id: 'soup_cup_paper',
    label: 'Soup Cup',
    description: 'Heavy paper soup cup.',
    formatSpec: 'heavy duty paper soup cup with vented lid',
    subjectNoun: 'soup cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'soda_cup_paper',
    label: 'Soda Cup',
    description: 'Paper drink cup with straw.',
    formatSpec: 'waxed paper soda cup with plastic lid and straw',
    subjectNoun: 'soda cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'milkshake_cup',
    label: 'Milkshake Cup',
    description: 'Clear cup with whipped cream.',
    formatSpec: 'clear plastic milkshake cup with whipped cream dome lid',
    subjectNoun: 'milkshake',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'slushie_cup',
    label: 'Slushie Cup',
    description: 'Cup with dome lid.',
    formatSpec: 'paper cup with clear dome lid for slushie',
    subjectNoun: 'slushie cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'ice_cream_cone_paper',
    label: 'Cone Sleeve',
    description: 'Paper sleeve on waffle cone.',
    formatSpec: 'paper wrapper sleeve on a waffle ice cream cone',
    subjectNoun: 'cone sleeve',
    icon: <Icons.IceCream />,
    category: 'FastFood'
  },
  {
    id: 'sundae_cup',
    label: 'Sundae Cup',
    description: 'Plastic dessert cup.',
    formatSpec: 'clear plastic ice cream sundae cup',
    subjectNoun: 'sundae cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'churro_sleeve',
    label: 'Churro Sleeve',
    description: 'Long paper pocket.',
    formatSpec: 'long paper sleeve holder for a churro',
    subjectNoun: 'churro sleeve',
    icon: <Icons.Fries />,
    category: 'FastFood'
  },
  {
    id: 'pretzel_paper',
    label: 'Pretzel Wrap',
    description: 'Greaseproof paper sheet.',
    formatSpec: 'soft pretzel resting on a sheet of greaseproof paper',
    subjectNoun: 'pretzel',
    icon: <Icons.Pretzel />,
    category: 'FastFood'
  },
  {
    id: 'popcorn_tub',
    label: 'Popcorn Tub',
    description: 'Movie theater popcorn bucket.',
    formatSpec: 'large paper movie theater popcorn tub',
    subjectNoun: 'popcorn tub',
    icon: <Icons.ChickenBucket />,
    category: 'FastFood'
  },
  {
    id: 'tenders_basket',
    label: 'Tenders Basket',
    description: 'Plastic diner basket.',
    formatSpec: 'plastic diner food basket with checkered liner paper',
    subjectNoun: 'food basket',
    icon: <Icons.Basket />,
    category: 'FastFood'
  },
  {
    id: 'fish_chips_box',
    label: 'Fish & Chips',
    description: 'Newsprint style box.',
    formatSpec: 'cardboard food box with newsprint liner for fish and chips',
    subjectNoun: 'food box',
    icon: <Icons.NuggetBox />,
    category: 'FastFood'
  },
  {
    id: 'donut_box_single',
    label: 'Single Donut',
    description: 'Small individual donut box.',
    formatSpec: 'small square individual donut box',
    subjectNoun: 'donut box',
    icon: <Icons.Donut />,
    category: 'FastFood'
  },
  {
    id: 'cookie_bag_paper',
    label: 'Cookie Bag',
    description: 'Small glassine bag.',
    formatSpec: 'small translucent glassine paper bag for a cookie',
    subjectNoun: 'cookie bag',
    icon: <Icons.FryBag />,
    category: 'FastFood'
  },
  // NEW 40 ITEMS
  {
    id: 'onion_ring_tower',
    label: 'Onion Ring Tower',
    description: 'Vertical stack of onion rings.',
    formatSpec: 'vertical metal spindle stack of fried onion rings',
    subjectNoun: 'onion ring tower',
    icon: <Icons.OnionRings />,
    category: 'FastFood'
  },
  {
    id: 'mozzarella_sticks',
    label: 'Mozzarella Sticks',
    description: 'Box of cheese sticks.',
    formatSpec: 'cardboard box containing fried mozzarella cheese sticks',
    subjectNoun: 'cheese sticks',
    icon: <Icons.MozzarellaSticks />,
    category: 'FastFood'
  },
  {
    id: 'slider_trio',
    label: 'Slider Trio',
    description: 'Three mini burgers.',
    formatSpec: 'three mini beef slider burgers side by side',
    subjectNoun: 'sliders',
    icon: <Icons.Slider />,
    category: 'FastFood'
  },
  {
    id: 'chicken_sandwich_premium',
    label: 'Premium Chicken',
    description: 'Brioche bun chicken sandwich.',
    formatSpec: 'crispy chicken sandwich on a shiny brioche bun',
    subjectNoun: 'chicken sandwich',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'fish_sandwich',
    label: 'Fish Sandwich',
    description: 'Square fish fillet burger.',
    formatSpec: 'fried fish fillet sandwich with tartar sauce and cheese',
    subjectNoun: 'fish sandwich',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'croissant_sandwich',
    label: 'Croissant Sandwich',
    description: 'Breakfast egg croissant.',
    formatSpec: 'bacon egg and cheese croissant breakfast sandwich',
    subjectNoun: 'breakfast croissant',
    icon: <Icons.Burger />,
    category: 'FastFood'
  },
  {
    id: 'biscuit_sandwich',
    label: 'Biscuit Sandwich',
    description: 'Sausage biscuit.',
    formatSpec: 'buttermilk biscuit breakfast sandwich with sausage patty',
    subjectNoun: 'biscuit sandwich',
    icon: <Icons.Biscuit />,
    category: 'FastFood'
  },
  {
    id: 'hash_brown',
    label: 'Hash Brown',
    description: 'Oval hash brown patty.',
    formatSpec: 'golden brown oval hash brown patty in paper sleeve',
    subjectNoun: 'hash brown',
    icon: <Icons.HashBrown />,
    category: 'FastFood'
  },
  {
    id: 'pancake_platter',
    label: 'Pancake Platter',
    description: 'Styrofoam breakfast container.',
    formatSpec: 'styrofoam takeout container with pancakes and syrup',
    subjectNoun: 'pancake platter',
    icon: <Icons.Pancakes />,
    category: 'FastFood'
  },
  {
    id: 'waffle_fry_box',
    label: 'Waffle Fries',
    description: 'Carton of waffle cut fries.',
    formatSpec: 'red paper carton filled with waffle cut fries',
    subjectNoun: 'waffle fries',
    icon: <Icons.WaffleFries />,
    category: 'FastFood'
  },
  {
    id: 'loaded_fries',
    label: 'Loaded Fries',
    description: 'Fries with cheese and bacon.',
    formatSpec: 'paper boat of french fries topped with liquid cheese and bacon',
    subjectNoun: 'loaded fries',
    icon: <Icons.LoadedFries />,
    category: 'FastFood'
  },
  {
    id: 'chili_dog',
    label: 'Chili Dog',
    description: 'Hot dog with chili topping.',
    formatSpec: 'hot dog bun with chili and cheese topping in a tray',
    subjectNoun: 'chili dog',
    icon: <Icons.ChiliDog />,
    category: 'FastFood'
  },
  {
    id: 'quesadilla_folded',
    label: 'Quesadilla',
    description: 'Grilled folded tortilla.',
    formatSpec: 'toasted folded flour tortilla quesadilla',
    subjectNoun: 'quesadilla',
    icon: <Icons.PizzaBox />, // Folded shape
    category: 'FastFood'
  },
  {
    id: 'nachos_box_grande',
    label: 'Grande Nachos',
    description: 'Large box of nachos.',
    formatSpec: 'cardboard box filled with tortilla chips and toppings',
    subjectNoun: 'nachos box',
    icon: <Icons.ChickenBucket />,
    category: 'FastFood'
  },
  {
    id: 'taco_salad',
    label: 'Taco Salad',
    description: 'Crispy tortilla bowl salad.',
    formatSpec: 'crispy fried tortilla shell bowl filled with taco salad',
    subjectNoun: 'taco salad',
    icon: <Icons.TacoSalad />,
    category: 'FastFood'
  },
  {
    id: 'churro_bag',
    label: 'Churros',
    description: 'Paper bag of mini churros.',
    formatSpec: 'small paper bag filled with mini churro bites',
    subjectNoun: 'churros',
    icon: <Icons.FryBag />,
    category: 'FastFood'
  },
  {
    id: 'dipped_cone',
    label: 'Dipped Cone',
    description: 'Chocolate dipped soft serve.',
    formatSpec: 'soft serve ice cream cone dipped in hard chocolate shell',
    subjectNoun: 'dipped cone',
    icon: <Icons.DippedCone />,
    category: 'FastFood'
  },
  {
    id: 'fancy_shake',
    label: 'Mason Jar Shake',
    description: 'Over-the-top milkshake.',
    formatSpec: 'mason jar milkshake with extravagant toppings and donut',
    subjectNoun: 'crazy milkshake',
    icon: <Icons.FancyShake />,
    category: 'FastFood'
  },
  {
    id: 'smoothie_cup',
    label: 'Smoothie',
    description: 'Clear plastic smoothie cup.',
    formatSpec: 'colorful fruit smoothie in a clear plastic cup with dome lid',
    subjectNoun: 'smoothie',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'iced_coffee',
    label: 'Iced Coffee',
    description: 'Plastic cup with ice coffee.',
    formatSpec: 'clear plastic cup with iced coffee and cream',
    subjectNoun: 'iced coffee',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'hot_coffee_paper',
    label: 'Hot Coffee',
    description: 'Paper coffee cup with lid.',
    formatSpec: 'standard paper hot coffee cup with travel lid',
    subjectNoun: 'coffee cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'kids_meal_box',
    label: 'Kids Meal',
    description: 'Cardboard box with handles.',
    formatSpec: 'colorful cardboard kids meal box with handle',
    subjectNoun: 'kids meal box',
    icon: <Icons.KidsMealBox />,
    category: 'FastFood'
  },
  {
    id: 'apple_pie_sleeve',
    label: 'Apple Pie',
    description: 'Rectangular pie sleeve.',
    formatSpec: 'cardboard sleeve containing a hot apple pie turnover',
    subjectNoun: 'apple pie',
    icon: <Icons.ApplePie />,
    category: 'FastFood'
  },
  {
    id: 'cinnamon_stix',
    label: 'Cinnamon Stix',
    description: 'Box of breadsticks.',
    formatSpec: 'small pizza box with cinnamon breadsticks',
    subjectNoun: 'breadsticks',
    icon: <Icons.PizzaBox />,
    category: 'FastFood'
  },
  {
    id: 'chicken_wings_box',
    label: 'Wings Box',
    description: 'Styrofoam wing container.',
    formatSpec: 'styrofoam container with buffalo chicken wings',
    subjectNoun: 'wings box',
    icon: <Icons.WingBox />,
    category: 'FastFood'
  },
  {
    id: 'boneless_wings',
    label: 'Boneless Wings',
    description: 'Plastic container of wings.',
    formatSpec: 'black plastic container with boneless wings and ranch',
    subjectNoun: 'boneless wings',
    icon: <Icons.NuggetBox />,
    category: 'FastFood'
  },
  {
    id: 'teriyaki_bowl',
    label: 'Teriyaki Bowl',
    description: 'Bowl with rice and chicken.',
    formatSpec: 'black plastic bowl with white rice and teriyaki chicken',
    subjectNoun: 'rice bowl',
    icon: <Icons.RiceBowl />,
    category: 'FastFood'
  },
  {
    id: 'egg_tart',
    label: 'Egg Tart',
    description: 'Portuguese egg tart.',
    formatSpec: 'golden portuguese egg tart pastry',
    subjectNoun: 'egg tart',
    icon: <Icons.Donut />, // Round pastry
    category: 'FastFood'
  },
  {
    id: 'bao_bun',
    label: 'Bao Bun',
    description: 'Steamed pork bun.',
    formatSpec: 'white fluffy steamed bbq pork bun',
    subjectNoun: 'bao bun',
    icon: <Icons.BaoBun />,
    category: 'FastFood'
  },
  {
    id: 'dim_sum_box',
    label: 'Dim Sum Box',
    description: 'Small takeout box.',
    formatSpec: 'small paper takeout box for dim sum',
    subjectNoun: 'dim sum box',
    icon: <Icons.NuggetBox />,
    category: 'FastFood'
  },
  {
    id: 'spring_rolls',
    label: 'Spring Rolls',
    description: 'Fried spring rolls.',
    formatSpec: 'crispy fried spring rolls on a plate',
    subjectNoun: 'spring rolls',
    icon: <Icons.SpringRoll />,
    category: 'FastFood'
  },
  {
    id: 'curry_bowl',
    label: 'Curry Bowl',
    description: 'Bowl of curry and rice.',
    formatSpec: 'bowl of japanese curry rice',
    subjectNoun: 'curry bowl',
    icon: <Icons.RiceBowl />,
    category: 'FastFood'
  },
  {
    id: 'gyro_platter',
    label: 'Gyro Platter',
    description: 'Plate with gyro meat and pita.',
    formatSpec: 'styrofoam platter with gyro meat, fries and pita',
    subjectNoun: 'gyro platter',
    icon: <Icons.GyroPlatter />,
    category: 'FastFood'
  },
  {
    id: 'falafel_wrap',
    label: 'Falafel Wrap',
    description: 'Pita wrap with falafel.',
    formatSpec: 'paper wrapped falafel pita sandwich',
    subjectNoun: 'falafel wrap',
    icon: <Icons.Wrap />,
    category: 'FastFood'
  },
  {
    id: 'poutine',
    label: 'Poutine',
    description: 'Fries with gravy and curds.',
    formatSpec: 'cardboard bowl of poutine fries with gravy',
    subjectNoun: 'poutine',
    icon: <Icons.Poutine />,
    category: 'FastFood'
  },
  {
    id: 'corn_cob',
    label: 'Corn on Cob',
    description: 'Foil wrapped corn.',
    formatSpec: 'corn on the cob wrapped in foil',
    subjectNoun: 'corn cob',
    icon: <Icons.Burrito />, // Similar shape
    category: 'FastFood'
  },
  {
    id: 'baked_potato',
    label: 'Baked Potato',
    description: 'Loaded baked potato container.',
    formatSpec: 'plastic container with a loaded baked potato',
    subjectNoun: 'baked potato',
    icon: <Icons.BakedPotato />,
    category: 'FastFood'
  },
  {
    id: 'bread_bowl',
    label: 'Bread Bowl',
    description: 'Soup in sourdough bowl.',
    formatSpec: 'clam chowder soup inside a sourdough bread bowl',
    subjectNoun: 'bread bowl',
    icon: <Icons.BreadBowl />,
    category: 'FastFood'
  },
  {
    id: 'salad_shaker',
    label: 'Salad Shaker',
    description: 'Tall plastic salad cup.',
    formatSpec: 'tall clear plastic cup filled with salad greens',
    subjectNoun: 'salad cup',
    icon: <Icons.DrinkCup />,
    category: 'FastFood'
  },
  {
    id: 'parfait_cup',
    label: 'Yogurt Parfait',
    description: 'Yogurt with granola.',
    formatSpec: 'clear plastic cup with yogurt and granola parfait',
    subjectNoun: 'parfait',
    icon: <Icons.Parfait />,
    category: 'FastFood'
  }
];
