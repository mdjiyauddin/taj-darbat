import * as images from '../utils/imageUrls';

export const dishes = [
  // --- Veg Starters ---
  {
    id: 'd1',
    name: 'Dum Aloo Banarasi',
    category: 'Veg Starters',
    isVeg: true,
    price: 280,
    description: 'Slow-cooked baby potatoes inside a crisp skin, stuffed with paneer and herbs, served in a smoky yogurt gravy.',
    image: images.VEG_1,
    featured: true
  },
  {
    id: 'd2',
    name: 'Tandoori Paneer Tikka',
    category: 'Veg Starters',
    isVeg: true,
    price: 320,
    description: 'Fresh heritage paneer cubes marinated overnight in home-ground spices, hung curd, and roasted over charcoal.',
    image: images.VEG_4,
    featured: false
  },
  {
    id: 'd3',
    name: 'Hara Bhara Kebab',
    category: 'Veg Starters',
    isVeg: true,
    price: 260,
    description: 'Crisp patties of spinach, green peas, and mashed paneer, spiced with aromatic garam masala and pan-fried.',
    image: images.VEG_5,
    featured: false
  },
  {
    id: 'd4',
    name: 'Vegetable Seekh Kebab',
    category: 'Veg Starters',
    isVeg: true,
    price: 270,
    description: 'Skewered minced seasonal vegetables, roasted spices, and crumbs, grilled on an open clay tandoor.',
    image: images.VEG_6,
    featured: false
  },

  // --- Non-Veg Starters ---
  {
    id: 'd5',
    name: 'Seekh Kebab Platter',
    category: 'Non-Veg Starters',
    isVeg: false,
    price: 480,
    description: 'Minced lamb skewered and grilled over charcoal, seasoned with fresh coriander, mint, and dry-roasted spices.',
    image: images.NONVEG_2,
    featured: true
  },
  {
    id: 'd6',
    name: 'Tandoori Chicken',
    category: 'Non-Veg Starters',
    isVeg: false,
    price: 450,
    description: 'Half-chicken on the bone marinated in Kashmiri red chilies and rich yogurt, roasted to juicy tenderness.',
    image: images.NONVEG_6,
    featured: false
  },
  {
    id: 'd7',
    name: 'Murg Malai Tikka',
    category: 'Non-Veg Starters',
    isVeg: false,
    price: 390,
    description: 'Boneless chicken cubes steeped in a rich marinade of cream, cheese, cardamom, and green chilies.',
    image: images.NONVEG_4,
    featured: false
  },
  {
    id: 'd8',
    name: 'Galouti Kebab',
    category: 'Non-Veg Starters',
    isVeg: false,
    price: 460,
    description: 'Melt-in-the-mouth minced lamb patties from Awadh, smoked and shallow-fried in ghee.',
    image: images.NONVEG_5,
    featured: false
  },

  // --- Veg Main ---
  {
    id: 'd9',
    name: 'Paneer Lababdar',
    category: 'Veg Main',
    isVeg: true,
    price: 320,
    description: 'Thick cubes of paneer cooked in a rich tomato-cashew gravy with hand-crushed spices and grated paneer.',
    image: images.VEG_2,
    featured: true
  },
  {
    id: 'd10',
    name: 'Dal Makhani 24hr',
    category: 'Veg Main',
    isVeg: true,
    price: 260,
    description: 'Black lentils and kidney beans slow-cooked overnight on a tandoor, finished with white butter and fresh cream.',
    image: images.VEG_3,
    featured: true
  },
  {
    id: 'd11',
    name: 'Shahi Malai Kofta',
    category: 'Veg Main',
    isVeg: true,
    price: 340,
    description: 'Mouth-melting paneer and dry-fruit dumplings floating in an ultra-luxurious, white onion cashew gravy.',
    image: images.VEG_6,
    featured: false
  },
  {
    id: 'd12',
    name: 'Kadhai Paneer',
    category: 'Veg Main',
    isVeg: true,
    price: 310,
    description: 'Paneer tossed with bell peppers, tomatoes, and freshly roasted kadhai masala in a thick, spicy gravy.',
    image: images.VEG_4,
    featured: false
  },
  {
    id: 'd13',
    name: 'Yellow Dal Tadka',
    category: 'Veg Main',
    isVeg: true,
    price: 210,
    description: 'Smooth yellow lentils tempered twice with garlic, cumin, red chilies, and pure cow ghee.',
    image: images.VEG_5,
    featured: false
  },

  // --- Non-Veg Main ---
  {
    id: 'd14',
    name: 'Mutton Rogan Josh',
    category: 'Non-Veg Main',
    isVeg: false,
    price: 560,
    description: 'Kashmiri-style mutton curry cooked with dried ginger, fennel seeds, and naturally dyed using alkanet root.',
    image: images.NONVEG_3,
    featured: true
  },
  {
    id: 'd15',
    name: 'Butter Chicken',
    category: 'Non-Veg Main',
    isVeg: false,
    price: 440,
    description: 'Tandoori chicken shredded and simmered in a velvet tomato gravy, enriched with butter and dried fenugreek.',
    image: images.NONVEG_4,
    featured: false
  },
  {
    id: 'd16',
    name: 'Mutton Nihari',
    category: 'Non-Veg Main',
    isVeg: false,
    price: 580,
    description: 'A rich, slow-cooked shank stew simmered overnight, flavored with flour-thickened marrow spices.',
    image: images.NONVEG_5,
    featured: false
  },
  {
    id: 'd17',
    name: 'Lucknowi Chicken Korma',
    category: 'Non-Veg Main',
    isVeg: false,
    price: 430,
    description: 'Classic Awadhi chicken preparation in a fragrant brown onion and cashew-saffron gravy.',
    image: images.NONVEG_1,
    featured: false
  },
  {
    id: 'd18',
    name: 'Handi Murg',
    category: 'Non-Veg Main',
    isVeg: false,
    price: 420,
    description: 'Chicken pieces cooked inside a sealed clay handi with whole spices, tomatoes, and green chilies.',
    image: images.NONVEG_6,
    featured: false
  },

  // --- Biryani ---
  {
    id: 'd19',
    name: 'Lucknawi Chicken Biryani',
    category: 'Biryani',
    isVeg: false,
    price: 420,
    description: 'Aged basmati rice, whole spices, and marinated chicken cooked on seal-tight dum with saffron water.',
    image: images.NONVEG_1,
    featured: true
  },
  {
    id: 'd20',
    name: 'Mutton Dum Biryani',
    category: 'Biryani',
    isVeg: false,
    price: 520,
    description: 'Fragrant basmati layered with tender mutton marinated in yogurt and spices, cooked on slow charcoal fire.',
    image: images.NONVEG_3,
    featured: false
  },
  {
    id: 'd21',
    name: 'Handi Veg Biryani',
    category: 'Biryani',
    isVeg: true,
    price: 290,
    description: 'A colorful medley of garden vegetables and aged long-grain basmati, layered with brown onions and mint.',
    image: images.VEG_3,
    featured: false
  },
  {
    id: 'd22',
    name: 'Paneer Tikka Biryani',
    category: 'Biryani',
    isVeg: true,
    price: 320,
    description: 'Spiced charcoal-roasted paneer tikka chunks layered with aromatic saffron rice and cooked in a sealed pot.',
    image: images.VEG_2,
    featured: false
  },

  // --- Breads ---
  {
    id: 'd23',
    name: 'Butter Naan',
    category: 'Breads',
    isVeg: true,
    price: 60,
    description: 'Leavened clay-oven flatbread, baked fresh and loaded with warm melted butter.',
    image: images.BREAD_1,
    featured: false
  },
  {
    id: 'd24',
    name: 'Garlic Naan',
    category: 'Breads',
    isVeg: true,
    price: 80,
    description: 'Tandoori flatbread topped with fine-chopped garlic, fresh coriander leaves, and brushings of butter.',
    image: images.BREAD_1,
    featured: false
  },
  {
    id: 'd25',
    name: 'Tandoori Roti',
    category: 'Breads',
    isVeg: true,
    price: 30,
    description: 'Unleavened whole wheat flatbread baked directly on the clay walls of our blazing tandoor.',
    image: images.BREAD_2,
    featured: false
  },
  {
    id: 'd26',
    name: 'Lachha Paratha',
    category: 'Breads',
    isVeg: true,
    price: 50,
    description: 'Layered whole wheat bread, pleated and folded with butter, baked till golden brown and crisp.',
    image: images.BREAD_2,
    featured: false
  },

  // --- Desserts ---
  {
    id: 'd27',
    name: 'Gulab Jamun',
    category: 'Desserts',
    isVeg: true,
    price: 120,
    description: 'Warm, golden khoya dumplings soaked in green cardamom and saffron-infused sugar syrup.',
    image: images.DESSERT_1,
    featured: false
  },
  {
    id: 'd28',
    name: 'Rasmalai',
    category: 'Desserts',
    isVeg: true,
    price: 140,
    description: 'Soft cottage cheese discs steeped in sweetened, reduced milk flavored with cardamom, pistachio, and saffron.',
    image: images.DESSERT_1,
    featured: false
  },
  {
    id: 'd29',
    name: 'Kulfi Falooda',
    category: 'Desserts',
    isVeg: true,
    price: 150,
    description: 'Traditional slow-churned malai kulfi served over starch vermicelli, rose syrup, and sweet basil seeds.',
    image: images.DESSERT_2,
    featured: false
  },
  {
    id: 'd30',
    name: 'Shahi Tukda',
    category: 'Desserts',
    isVeg: true,
    price: 160,
    description: 'Ghee-fried bread slices soaked in cardamom syrup, topped with thick rabri, silver leaf, and pistachios.',
    image: images.DESSERT_2,
    featured: false
  },

  // --- Beverages ---
  {
    id: 'd31',
    name: 'Mango Lassi',
    category: 'Beverages',
    isVeg: true,
    price: 110,
    description: 'Thick yogurt shake blended with fresh Alphonso mango pulp, green cardamom, and dry fruits.',
    image: images.BEVERAGE_2,
    featured: false
  },
  {
    id: 'd32',
    name: 'Masala Chai',
    category: 'Beverages',
    isVeg: true,
    price: 60,
    description: 'Freshly brewed milk tea simmered with ginger, cardamom, cinnamon, and black pepper.',
    image: images.BEVERAGE_1,
    featured: false
  },
  {
    id: 'd33',
    name: 'Fresh Lime Soda',
    category: 'Beverages',
    isVeg: true,
    price: 80,
    description: 'Fresh squeezed lime juice with club soda, served sweet, salted, or mixed with black salt.',
    image: images.BEVERAGE_1,
    featured: false
  },
  {
    id: 'd34',
    name: 'Jaljeera',
    category: 'Beverages',
    isVeg: true,
    price: 70,
    description: 'A tangy, cooling Indian lemonade flavored with cumin, mint, black salt, and dry mango powder.',
    image: images.BEVERAGE_2,
    featured: false
  },

  // --- Kids Menu ---
  {
    id: 'd35',
    name: 'Mild Paneer Tikka',
    category: 'Kids Menu',
    isVeg: true,
    price: 210,
    description: 'Paneer cubes marinated in cream, cheese, and mild yellow spices, roasted gently for delicate palates.',
    image: images.KIDS_MENU_1,
    featured: false
  },
  {
    id: 'd36',
    name: 'Mild Butter Chicken',
    category: 'Kids Menu',
    isVeg: false,
    price: 280,
    description: 'Juicy tandoori chicken cooked in a honey-sweetened butter sauce with no red chilies.',
    image: images.KIDS_MENU_2,
    featured: false
  }
];
