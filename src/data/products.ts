import { Product } from '../types';

// Example of how to add your own products
// Replace this array with your 800 products
export const products: Product[] = [
  // Add your products here following this format:
  // {
  //   id: 'unique-id',
  //   name: 'Product Name',
  //   price: 12.99,
  //   originalPrice: 15.99, // optional for sale items
  //   image: 'https://your-image-url.com/image.jpg',
  //   category: 'category-id', // must match category IDs in categories.ts
  //   rating: 4.5,
  //   reviews: 123,
  //   description: 'Product description',
  //   inStock: true,
  //   isNew: false, // optional
  //   isOnSale: false, // optional
  //   nutritionInfo: { // optional for food items
  //     calories: 100,
  //     protein: '5g',
  //     carbs: '20g',
  //     fat: '2g'
  //   }
  // },

  // Condiments & Seasonings
  {
    id: '1',
    name: 'Alberto Balsam Raspberry Fragrance Shampoo - 350ml',
    price: 1.49
,
    originalPrice: 1.49
,
    image: 'https://i.pinimg.com/1200x/3d/2c/da/3d2cda4fa97f4c3f5a1ea1ce48924e2c.jpg',
    category: 'BEAUTY & PERSONAL CARE',
    rating: 4.8,
    reviews: 100,
    description: 'alberto-balsam-raspberry-shampoo-350ml',
    inStock: true,
    isOnSale: true,
    nutritionInfo: {
      calories: 884,
      protein: '0g',
      carbs: '0g',
      fat: ''
    }
  },
  {
    id: '2',
    name: 'B Damsel Groundnut',
    price:1.49,
    image: 'https://i.pinimg.com/736x/cf/f1/32/cff132174d17e3cea9eb64e6b122c56d.jpg',
    category: 'SNACKS & TREATS',
    rating: 4.6,
    reviews: 89,
    description: 'B Damsel Groundnut',
    inStock: true,
    isNew: true
  },
  {
    id: '3',
    name: 'B Damsel Tigernut 500g',
    price: 5.00,
    image: 'https://i.pinimg.com/1200x/f3/e5/d8/f3e5d8ba88e1b78965ea10326b139878.jpg',
    category: 'SNACKS & TREATS',
    rating: 4.9,
    reviews: 156,
    description: 'B Damsel Tigernut 500g',
    inStock: true
  },

  // Cooking Oils
  {
    id: '4',
    name: 'Carex moisture plus 500ml',
    price: 1.49,
    image: 'https://i.pinimg.com/736x/b6/ad/cb/b6adcb724017464a2c409d25c71900ff.jpg',
    category: 'BEAUTY & PERSONAL CARE',
    rating: 4.7,
    reviews: 98,
    description: 'Carex moisture plus 500ml.',
    inStock: true
  },
  {
    id: '5',
    name: 'Carex Original Shower gel 500ml',
    price: 1.49
,
    originalPrice: 1.49
,
    image: 'https://i.pinimg.com/736x/22/3d/31/223d31d978ab8b26fb989fcf508fcd7d.jpg',
    category: 'BEAUTY & PERSONAL CARE',
    rating: 4.4,
    reviews: 67,
    description: 'Carex Original Shower gel 500ml.',
    inStock: true,
    isOnSale: false
  },

  // Grains & Flours
  {
    id: '6',
    name: 'Carex Peoney and Blossom 500ml',
    price: 1.99,
    image: 'https://i.pinimg.com/736x/76/5d/a3/765da334c511cfd2702bb32587b0f563.jpg',
    category: 'BEAUTY & PERSONAL CARE',
    rating: 4.5,
    reviews: 112,
    description: 'Carex Peoney and Blossom 500ml',
    inStock: true
  },
  {
    id: '7',
    name: 'Dalgety Effective Slimline Herbal Infusion',
    price: 3.99,
    image: 'https://i.pinimg.com/736x/dd/59/e0/dd59e0bf287aa80e6e07b17e05e3134c.jpg',
    rating: 4.3,
    reviews: 78,
    description: 'Dalgety Effective Slimline Herbal Infusion.',
    inStock: true
  },

  // Vegetables
  {
    id: '8',
    name: 'Dalgety Instant Ginger Tea',
    price: 3.49,
    image: 'https://i.pinimg.com/736x/a8/63/a3/a863a38ed69183f80cee290c66521ecb.jpg',
    category: 'DRINKS & BEVERAGES',
    rating: 4.6,
    reviews: 145,
    description: 'Dalgety Instant Ginger Tea',
    inStock: true
  },
  {
    id: '9',
    name: 'Duzzit Floor Wipess 24',
    price: 1.29,
    image: 'https://i.pinimg.com/736x/d7/d2/0f/d7d20f669aa64f7766a9727b84fc1cad.jpg',
    category: 'HOUSEHOLD ITEMS',
    rating: 4.8,
    reviews: 92,
    description: 'Duzzit Floor Wipess 24.',
    inStock: true,
    isNew: true
  },

  // Proteins & Poultry
  {
    id: '10',
    name: 'Easy Seriously Thick Bacterial Citrus 2L',
    price: 18.99,
    image: 'https://i.pinimg.com/736x/9a/16/57/9a1657ceaca25641d5a7aed8981c1896.jpg',
    category: 'household-items',
    rating: 2.49,
    reviews: 134,
    description: 'Easy Seriously Thick Bacterial Citrus 2L.',
    inStock: true
  },
  {
    id: '11',
    name: 'Easy seriously Thick Bleach 750ml',
    price: 1.09,
    image: 'https://i.pinimg.com/736x/ea/d0/d3/ead0d300c30185aba319aa490bbe1dc3.jpg',
    category: 'household-items',
    rating: 4.9,
    reviews: 87,
    description: 'Easy seriously Thick Bleach 750ml.',
    inStock: true
  },

  // Snacks & Treats
  {
    id: '12',
    name: 'Easy Seriously Thick Bleach Original 2L',
    price:2.49,
    originalPrice: 2.49,
    image: 'https://i.pinimg.com/736x/9a/16/57/9a1657ceaca25641d5a7aed8981c1896.jpg',
    category: 'household-items',
    rating: 4.5,
    reviews: 203,
    description: 'Easy Seriously Thick Bleach Original 2L',
    inStock: true,
    isOnSale: true
  },
  {
    id: '13',
    name: 'Easy Washing Up Liquid 500ml',
    price: 7.99,
    image: 'https://i.pinimg.com/736x/31/e7/3d/31e73dbc36a94426d8870f5eb538a328.jpg',
    category: 'household-items',
    rating:0.85,
    reviews: 167,
    description: 'Easy Washing Up Liquid 500ml',
    inStock: true
  },

  // Drinks & Beverages
  {
    id: '14',
    name: 'Elbow grease Anti bacterial wipes',
    price: 1.49,
    image: 'https://i.pinimg.com/736x/b8/17/c1/b817c1f2b082aab7c615f27a6f8b168d.jpg',
    category: 'household-items',
    rating: 4.4,
    reviews: 89,
    description: 'Elbow grease Anti bacterial wipes.',
    inStock: true
  },
  {
    id: '15',
    name: 'Elbow Grease Power Cloths',
    price: 1.99,
    image: 'https://i.pinimg.com/736x/cf/e3/1b/cfe31b2570aef2dd72abd799d491b453.jpg',
    category: 'household-items',
    rating: 4.6,
    reviews: 156,
    description: 'Elbow Grease Power Cloths.',
    inStock: true
  },

  // Household Items
  {
    id: '16',
    name: 'Emma Unsweetened Coconut Cream Powder 50g',
    price: 2.99,
    image: 'https://i.pinimg.com/736x/3b/f9/cf/3bf9cf4dd8b90f8c4e1485d923cda289.jpg',
    category: 'CONDIMENTS & SEASONINGS',
    rating: 4.3,
    reviews: 78,
    description: 'Emma Unsweetened Coconut Cream Powder 50g',
    inStock: true
  },

  // Beauty & Personal Care
  {
    id: '17',
    name: 'Ero Arike Balm 15g',
    price: 0.65,
    image: 'https://i.pinimg.com/736x/80/b4/ca/80b4ca54468f4a8210b018bae6d8cb9f.jpg',
    category: 'beauty-personal-care',
    rating: 4.7,
    reviews: 134,
    description: 'Ero Arike Balm 15g',
    inStock: true
  },
  {
    id: '18',
    name: 'Fairy Wul Lemon',
    price: 1.49,
    image: 'https://i.pinimg.com/736x/66/75/e6/6675e6739ea456fe226c23b0e5bec40e.jpg',
    category: 'household-items',
    rating: 4.8,
    reviews: 98,
    description: 'Fairy Wul Lemon.',
    inStock: true,
    isNew: true
  },
  {
    id: '19',
    name: 'Pink lady fresh apple',
    price: 0.55,
    image: 'https://i.pinimg.com/736x/2e/37/9d/2e379d7a68a4a91e0fef41e55bf7c39b.jpg',
    category: 'Vegetables',
    rating: 4.8,
    reviews: 98,
    description: 'Pink lady fresh apple.',
    inStock: true,
    
  },
  {
    id: '20',
    name: 'Sonia Tomato Mix - 2200g',
    price: 5.99,
    image: 'https://i.pinimg.com/736x/da/e0/c3/dae0c389a2a29d96d1b947522297a891.jpg',
    category: 'Vegetables',
    rating: 4.8,
    reviews: 98,
    description: 'Sonia Tomato Mix - 2200g',
    inStock: true,
    
  }
];