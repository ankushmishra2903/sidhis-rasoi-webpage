export interface MenuItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  price: number;
  category: string;
  image: string;
  isVeg: boolean;
}

export interface DishPage {
  slug: string;
  price: number;
  title: string;
  tagline: string;
  description: string;
  whyFamous: string;
  origin: string;
  image: string;
}

export const menuItems: MenuItem[] = [
  // Litti Chokha - Plate
  {
    id: "1",
    slug: "litti-chokha",
    name: "Litti Chokha Dry [2 Pieces]",
    description: "Traditional oven roasted dry litti with soft stuffing, served hot with freshly mashed chokha.",
    price: 150,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/9b8/7e6b9ed1de29b18aeb421642c38a29b8.png",
    isVeg: true,
  },
  {
    id: "2",
    slug: "litti-chokha",
    name: "Fried Litti Chokha [2 Pieces]",
    description: "Golden fried litti with crispy texture and rich masala filling, paired with classic chokha.",
    price: 160,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/4ed/13d2e276d9918333786c954b3ec5a4ed.jpg",
    isVeg: true,
  },
  {
    id: "3",
    slug: "litti-chokha",
    name: "Ghee Litti Chokha [2 Pieces]",
    description: "Hot litti dipped in pure desi ghee, aromatic and flavorful, served with fresh chokha.",
    price: 170,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/713/61d7232f7482cd48f67f3eb0f7e26713.png",
    isVeg: true,
  },
  // Mini Thali
  {
    id: "4",
    slug: "litti-chokha",
    name: "Litti Thali [Mini, 4 Pieces]",
    description: "Dry Roasted Litti [4 Pieces] + Chokha",
    price: 230,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/7b7/0d60a91f1da0e54bfcd6e067167c97b7.png",
    isVeg: true,
  },
  {
    id: "5",
    slug: "litti-chokha",
    name: "Fried Litti Thali [Mini, 4 Pieces]",
    description: "Crispy Fried Litti [4 pieces] + Fresh Chokha",
    price: 250,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/38a/2c802fcf1e4c482d5e9492f76883f38a.jpg",
    isVeg: true,
  },
  {
    id: "6",
    slug: "litti-chokha",
    name: "Ghee Litti Thali [Mini, 4 Pieces]",
    description: "Soft Litti [4 Pieces] Soaked in Pure Desi Ghee + Traditional Bihar Style Chokha (Baingan+Aloo+Tomato)",
    price: 270,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/cd3/07759f663adefa2b35e797aff3b8fcd3.png",
    isVeg: true,
  },
  // Family Thali
  {
    id: "7",
    slug: "litti-chokha",
    name: "Litti Dry Thali [8 Pieces, Family Pack]",
    description: "Dry Roasted Litti [8 Pieces] + Fresh Chokha — perfect for sharing!",
    price: 390,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/517/fba543b61c412af59baa99d172be1517.png",
    isVeg: true,
  },
  {
    id: "8",
    slug: "litti-chokha",
    name: "Fried Litti Thali [8 Pieces, Family Pack]",
    description: "Fried Litti [8 Pieces] + Fresh Chokha — great for family!",
    price: 430,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/de7/1854387415ca8c9c6f68471ffffbdde7.jpg",
    isVeg: true,
  },
  {
    id: "9",
    slug: "litti-chokha",
    name: "Ghee Litti Thali [8 Pieces, Family Pack]",
    description: "Ghee Loaded Litti [8 Pieces] + Classic Chokha — ultimate feast!",
    price: 450,
    category: "Litti Chokha",
    image: "https://b.zmtcdn.com/data/dish_photos/ea0/f4abcfe04495e54c4e0e04958ecf9ea0.png",
    isVeg: true,
  },
  // Traditional Special
  {
    id: "10",
    slug: "thekua",
    name: "Thekua - 250g",
    description: "Authentic homemade Bihari thekua, crunchy, mildly sweet and rich in traditional flavors.",
    price: 150,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/7de/1cee95f20816a791a58c554f96e137de.png",
    isVeg: true,
  },
  {
    id: "11",
    slug: "thekua",
    name: "Thekua - 500g",
    description: "Authentic homemade Bihari thekua, crunchy, mildly sweet and rich in traditional flavors.",
    price: 250,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/7de/1cee95f20816a791a58c554f96e137de.png",
    isVeg: true,
  },{
    id: "12",
    slug: "thekua",
    name: "Thekua - 1kg",
    description: "Authentic homemade Bihari thekua, crunchy, mildly sweet and rich in traditional flavors.",
    price: 450,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/7de/1cee95f20816a791a58c554f96e137de.png",
    isVeg: true,
  },
  {
    id: "13",
    slug: "chana-ghugni",
    name: "Chana Ghugni",
    description: "Rich and flavorful chana ghugni — perfect as a side or snack.",
    price: 100,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/dd4/e6ab0b58e705266d3a46ea7cf7247dd4.png",
    isVeg: true,
  },
  {
    id: "14",
    slug: "matar-ghugni",
    name: "Matar Ghugni",
    description: "Spicy matar ghugni — street-style Bihari taste.",
    price: 100,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/4f7/238a749b7f4072458c2a5515f5b084f7.png",
    isVeg: true,
  },
  {
    id: "15",
    slug: "chura-matar",
    name: "Chura Matar",
    description: "Classic Bihari chura matar — flattened rice with spiced green peas.",
    price: 100,
    category: "Traditional Special",
    image: "https://b.zmtcdn.com/data/dish_photos/283/99f0b418da1afdd322a5a2344192c283.png",
    isVeg: true,
  },
];

export const dishPages: DishPage[] = [
  {
    slug: "litti-chokha",
    price: 150,
    title: "Litti Chokha",
    tagline: "The Crown Jewel of Bihari Cuisine",
    description: "Litti Chokha is the most iconic dish of Bihar — roasted wheat balls stuffed with sattu (roasted gram flour) mixed with spices, mustard oil, and herbs. The litti is traditionally baked in a cow-dung fire, giving it an earthy, smoky flavor that is impossible to replicate. It is served with chokha — a mash made from roasted eggplant (baingan), boiled potatoes, and tomatoes, seasoned with mustard oil, green chilies, and fresh coriander.",
    whyFamous: "Litti Chokha is the soul food of Bihar. It dates back centuries and was even consumed by soldiers during long marches because of its long shelf life and high nutritional value. The dish represents the simplicity and richness of Bihari culture. At Sidhi's Rasoi, we bring this authentic taste to Raipur with traditional preparation methods and the finest ingredients.",
    origin: "Bihar, India — especially popular in Patna, Gaya, and Bhojpur regions",
    image: "https://b.zmtcdn.com/data/dish_photos/9b8/7e6b9ed1de29b18aeb421642c38a29b8.png",
  },
  {
    slug: "thekua",
    price: 150,
    title: "Thekua",
    tagline: "Bihar's Beloved Sweet Treat",
    description: "Thekua is a traditional Bihari sweet made from wheat flour, jaggery (gur), grated coconut, and ghee. The dough is shaped into beautiful patterns using a wooden mold (thekua saancha) and then deep-fried until golden and crispy. It has a crunchy exterior and a sweet, aromatic interior that melts in your mouth.",
    whyFamous: "Thekua holds immense cultural significance in Bihar. It is an essential offering during Chhath Puja — one of the most important festivals celebrated by Biharis. No Chhath celebration is complete without thekua. Beyond festivals, it's a beloved everyday snack that carries the warmth and nostalgia of home. At Sidhi's Rasoi, we make thekua the traditional way, preserving the authentic taste.",
    origin: "Bihar & Jharkhand — a staple during Chhath Puja festivities",
    image: "https://b.zmtcdn.com/data/dish_photos/7de/1cee95f20816a791a58c554f96e137de.png",
  },
  {
    slug: "chana-ghugni",
    price: 100,
    title: "Chana Ghugni",
    tagline: "The Perfect Street-Side Snack",
    description: "Chana Ghugni is a hearty, spicy curry made from dried black or yellow chickpeas cooked with onions, tomatoes, ginger, garlic, and an aromatic blend of Bihari spices. It's slow-cooked to perfection, allowing the chickpeas to absorb all the flavors, resulting in a rich, thick gravy that is both comforting and satisfying.",
    whyFamous: "Ghugni is one of the most popular street foods across Bihar, Bengal, and Eastern India. It's the go-to evening snack sold by roadside vendors, served hot with chopped onions, green chilies, and a squeeze of lemon. What makes it special is its versatility — it can be a snack, a side dish, or even a main course with roti or rice. Sidhi's Rasoi brings this street-style magic to your plate.",
    origin: "Bihar & Eastern India — a beloved street food staple",
    image: "https://b.zmtcdn.com/data/dish_photos/dd4/e6ab0b58e705266d3a46ea7cf7247dd4.png",
  },
  {
    slug: "matar-ghugni",
    price: 100,
    title: "Matar Ghugni",
    tagline: "Street-Style Spiced Green Peas",
    description: "Matar Ghugni is a spicy, tangy preparation of dried green peas cooked in a flavorful masala of onions, tomatoes, and traditional Bihari spices. The peas are soaked overnight and then slow-cooked until tender, creating a thick, aromatic curry that bursts with flavor in every bite.",
    whyFamous: "Matar Ghugni is the quintessential Bihari street food — you'll find it at every chai stall and street corner in Bihar. It's the perfect companion to evening chai and is loved for its robust, spicy flavors. The dish showcases how simple ingredients, when treated with care and tradition, can create something extraordinary. At Sidhi's Rasoi, we honor this tradition with every serving.",
    origin: "Bihar — a staple at every chai adda and street food cart",
    image: "https://b.zmtcdn.com/data/dish_photos/4f7/238a749b7f4072458c2a5515f5b084f7.png",
  },
  {
    slug: "chura-matar",
    price: 100,
    title: "Chura Matar",
    tagline: "Bihar's Comfort Breakfast",
    description: "Chura Matar is a traditional Bihari dish made from poha (flattened rice/chura) mixed with spiced green peas, onions, and a tempering of mustard seeds, curry leaves, and green chilies. It's a light yet filling dish that's often enjoyed as a breakfast or snack, garnished with fresh coriander and a squeeze of lemon.",
    whyFamous: "Chura Matar is a breakfast favorite across Bihar and is deeply tied to the daily life of Bihari households. It's quick to prepare, nutritious, and incredibly flavorful. The combination of crispy chura with the soft, spiced matar creates a beautiful contrast in textures. For many Biharis living away from home, chura matar is the taste of nostalgia. Sidhi's Rasoi brings this homely comfort to Raipur.",
    origin: "Bihar — a household breakfast staple across the state",
    image: "https://b.zmtcdn.com/data/dish_photos/283/99f0b418da1afdd322a5a2344192c283.png",
  },
];

export const getMenuItemsByCategory = () => {
  const categories: Record<string, MenuItem[]> = {};
  menuItems.forEach((item) => {
    if (!categories[item.category]) {
      categories[item.category] = [];
    }
    categories[item.category].push(item);
  });
  return categories;
};
