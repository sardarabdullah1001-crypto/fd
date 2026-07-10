/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Product, Review } from './types';

// Let's reference the generated images
export const IMAGES = {
  hero: '/src/assets/images/goldilocks_hero_1783698755865.jpg',
  brownie: '/src/assets/images/fudgy_brownie_1783698776377.jpg',
  cookie: '/src/assets/images/chocolate_cookie_1783698795346.jpg'
};

export const PRODUCTS: Product[] = [
  // --- BROWNIES ---
  {
    id: 'b1',
    name: 'Dark Chocolate Fudge Brownie',
    price: 275,
    category: 'brownies',
    description: 'Our signature fudgy masterpiece with an ultra-shiny crinkle top, dense chocolatey core, and finished with flakes of organic sea salt.',
    tags: ['Best Seller', 'Fudgy', 'Classic'],
    image: IMAGES.brownie,
    chefNotes: 'Serve warm with vanilla ice cream for the ultimate gourmet experience.'
  },
  {
    id: 'b2',
    name: 'Dark Chocolate Oreos Brownie',
    price: 300,
    category: 'brownies',
    description: 'Deep dark chocolate batter swirled with crushed Oreos inside and loaded with whole crunchy Oreo cookies on top.',
    tags: ['Oreo Loaded', 'Crunchy & Fudgy'],
    image: IMAGES.brownie,
    chefNotes: 'Perfect for Oreo lovers who crave double the chocolate crunch.'
  },
  {
    id: 'b3',
    name: 'Dark Chocolate Cheesecake Brownie',
    price: 350,
    category: 'brownies',
    description: 'A luxurious combination of our rich, dense chocolate fudge brownie swirled with a velvety, creamy vanilla cheesecake batter.',
    tags: ['Cheesecake Swirl', 'Rich'],
    image: IMAGES.brownie,
    chefNotes: 'Rich and tangy, featuring our house-crafted cream cheese blend.'
  },
  {
    id: 'b4',
    name: 'Red Velvet Oreos Brownie',
    price: 350,
    category: 'brownies',
    description: 'Vibrant crimson red velvet cocoa base swirled with a white chocolate drizzle and loaded with Oreo chunks.',
    tags: ['Vibrant', 'White Chocolate'],
    image: IMAGES.brownie,
    chefNotes: 'Stunning colors paired with signature Red Velvet flavor notes.'
  },
  {
    id: 'b5',
    name: 'Dark Chocolate Pistachio Cream Brownie',
    price: 400,
    category: 'brownies',
    description: 'Indulgent fudge brownie loaded with authentic, high-grade Persian pistachio butter cream and topped with crushed green pistachios.',
    tags: ['Premium Nut', 'Pistachio Butter', 'Chef\'s Special'],
    image: IMAGES.brownie,
    chefNotes: 'Our pistachios are slow-roasted in-house to release natural oils.'
  },
  {
    id: 'b6',
    name: 'Dark Chocolate Oreos Cheesecake Brownie',
    price: 400,
    category: 'brownies',
    description: 'A three-tiered dessert fantasy: classic fudge base, a layer of Oreos, topped with creamy vanilla cheesecake and crushed cookies.',
    tags: ['Triple Indulgence', 'Must Try'],
    image: IMAGES.brownie,
    chefNotes: 'A magnificent hybrid of cheesecake, brownie, and Oreo cookies.'
  },
  {
    id: 'b7',
    name: 'Brookie',
    price: 400,
    category: 'brownies',
    description: 'The ultimate crossover: half chewy chocolate chip cookie dough and half fudgy brownie baked together in a beautiful gold-ringed block.',
    tags: ['Hybrid', 'Perfect Balance'],
    image: IMAGES.hero,
    chefNotes: 'Get the best of both worlds with chocolate chips in every bite.'
  },
  {
    id: 'b8',
    name: 'Peanut Butter Swirl Brownie',
    price: 400,
    category: 'brownies',
    description: 'Decadent fudge brownie swirled with generous amounts of creamy, salty, house-made peanut butter. Sweet, salty, and ultra-dense.',
    tags: ['Sweet & Salty', 'Peanut Butter'],
    image: IMAGES.brownie,
    chefNotes: 'We use lightly salted, slow-churned peanut butter.'
  },
  {
    id: 'b9',
    name: 'Customised Brownie Slab 8x8',
    price: 2560,
    category: 'brownies',
    description: 'A massive 8x8 inch customized brownie slab of your choice. Perfect for birthdays, anniversaries, or celebratory pre-orders. Can be customized with a special icing message.',
    tags: ['Party Size', 'Customizable', 'Gifting'],
    image: IMAGES.hero,
    chefNotes: 'Includes a customized message card and premium packaging ribbon.'
  },

  // --- COOKIES ---
  {
    id: 'c1',
    name: 'Classic Chocolate Chip Cookie',
    price: 300,
    category: 'cookies',
    description: 'The golden standard. Soft-baked center, crispy caramelized edges, overflowing with premium milk and dark chocolate chips.',
    tags: ['Classic', 'Chewy'],
    image: IMAGES.cookie,
    chefNotes: 'Best enjoyed warm. Toast for 30 seconds for a freshly baked experience.'
  },
  {
    id: 'c2',
    name: 'NYC Chocolate Chunk Cookie',
    price: 320,
    category: 'cookies',
    description: 'Thick, giant NYC-style cookie loaded with massive hand-cut chunks of Belgian semi-sweet and milk chocolate. Crispy outside, gooey inside.',
    tags: ['NYC Giant', 'Gooey Core'],
    image: IMAGES.cookie,
    chefNotes: 'Weighs over 120 grams! Features premium imported chocolate chunks.'
  },
  {
    id: 'c3',
    name: 'Double Chocolate Cookie',
    price: 345,
    category: 'cookies',
    description: 'A rich chocolate dough loaded with semi-sweet chocolate chips for a double dose of dark chocolate goodness.',
    tags: ['Double Cocoa', 'Fudgy Center'],
    image: IMAGES.cookie,
    chefNotes: 'Baked with Dutch-processed extra dark cocoa powder.'
  },
  {
    id: 'c4',
    name: 'Triple Chocolate Cookie',
    price: 350,
    category: 'cookies',
    description: 'Gourmet dark cocoa cookie packed with white, milk, and dark Belgian chocolate chips. A chocoholic\'s true paradise.',
    tags: ['Triple Chocolate', 'Extravagant'],
    image: IMAGES.cookie,
    chefNotes: 'A beautiful contrast of milk, white, and dark chocolate chips.'
  },
  {
    id: 'c5',
    name: 'Red Velvet Cream Cheese Cookie',
    price: 355,
    category: 'cookies',
    description: 'Vibrant crimson cookie base with hints of premium cocoa, filled with a generous cream cheese frosting core that melts in your mouth.',
    tags: ['Cream Cheese Core', 'Warm Velvet'],
    image: IMAGES.cookie,
    chefNotes: 'We freeze the cream cheese core before baking to keep it soft and molten.'
  },
  {
    id: 'c6',
    name: 'Red Velvet Cookies & Cream',
    price: 375,
    category: 'cookies',
    description: 'Crimson cocoa dough mixed with white chocolate chips and crushed Oreo cookies, delivering a beautiful flavor fusion.',
    tags: ['Oreo Mix', 'Colorful'],
    image: IMAGES.cookie,
    chefNotes: 'Beautiful red velvet contrast with white chocolate chips.'
  },
  {
    id: 'c7',
    name: 'Chocolatechip Nuetella Cookie',
    price: 375,
    category: 'cookies',
    description: 'Our buttery chocolate chip dough stuffed with a giant, decadent, liquid Nutella core that flows when broken open.',
    tags: ['Nutella Stuffed', 'Best Seller', 'Gooey'],
    image: IMAGES.cookie,
    chefNotes: 'Warm slightly to experience the spectacular liquid Nutella lava flow!'
  },
  {
    id: 'c8',
    name: 'Double Chocolate Pistachio Cookie',
    price: 380,
    category: 'cookies',
    description: 'Extra dark chocolate cookie base filled with premium roasted local pistachios and Belgian white chocolate chips.',
    tags: ['Premium Nut', 'Exotic'],
    image: IMAGES.cookie,
    chefNotes: 'The saltiness of the pistachios perfectly balances the white chocolate.'
  },
  {
    id: 'c9',
    name: 'Matcha Strawberry Jam Cookie',
    price: 380,
    category: 'cookies',
    description: 'Premium Japanese Uji matcha cookie base with a bright, sweet, ruby-red strawberry jam well baked in the center.',
    tags: ['Matcha', 'Fruity', 'Artisanal'],
    image: IMAGES.cookie,
    chefNotes: 'We use authentic culinary Uji matcha for a vibrant green color.'
  },
  {
    id: 'c10',
    name: 'Brookie Cookie',
    price: 385,
    category: 'cookies',
    description: 'A beautiful cookie hybrid where our signature chocolate chip cookie dough is swirled together with fudgy brownie dough.',
    tags: ['Swirl', 'Texture Play'],
    image: IMAGES.hero,
    chefNotes: 'Crispy brownie skin and soft chocolate chip center combined.'
  },
  {
    id: 'c11',
    name: 'Smore\'s Cookie',
    price: 385,
    category: 'cookies',
    description: 'Graham cracker crumbs folded into our cookie dough, stuffed with dark chocolate chunks, and topped with a toasted, gooey campfire marshmallow.',
    tags: ['Marshmallow', 'Toasted'],
    image: IMAGES.cookie,
    chefNotes: 'Toasted under high heat to get that golden brown caramelized skin.'
  },
  {
    id: 'c12',
    name: 'Lemon Cheesecake Cookie',
    price: 390,
    category: 'cookies',
    description: 'Zesty lemon-infused cookie dough with a core of sweetened cream cheese filling, topped with a crunchy buttery graham cracker crumble.',
    tags: ['Zesty Lemon', 'Cheesecake Core'],
    image: IMAGES.cookie,
    chefNotes: 'A refreshing, citrusy alternative with high-grade organic lemon zest.'
  }
];

export const TIME_SLOTS = [
  '12:00 PM - 02:00 PM',
  '02:00 PM - 04:00 PM',
  '04:00 PM - 06:00 PM',
  '06:00 PM - 08:00 PM',
  '08:00 PM - 10:00 PM'
];

export const MOCK_REVIEWS: Review[] = [
  {
    id: 'r1',
    name: 'Aisha Khan',
    rating: 5,
    comment: 'The Chocolatechip Nuetella Cookie is an absolute dream! The Nutella core literally flows out when you warm it up. The branding and packaging is also gorgeous!',
    date: 'July 5, 2026',
    verified: true,
    itemBought: 'Chocolatechip Nuetella Cookie'
  },
  {
    id: 'r2',
    name: 'Zainab Jamil',
    rating: 5,
    comment: 'Best brownies in Lahore/Karachi. Extremely dense and fudgy. The Dark Chocolate Pistachio Cream is worth every rupee! Pre-ordering process was super smooth.',
    date: 'June 28, 2026',
    verified: true,
    itemBought: 'Dark Chocolate Pistachio Cream Brownie'
  },
  {
    id: 'r3',
    name: 'Bilal Siddiqui',
    rating: 5,
    comment: 'Outstanding customer service. I selected the pre-order date for 2 days later, and it was delivered exactly on the time slot I chose. Fresh, warm, and highly premium.',
    date: 'June 15, 2026',
    verified: true,
    itemBought: 'NYC Chocolate Chunk Cookie'
  }
];
