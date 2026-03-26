const CATEGORIES = ["Men", "Women", "Accessories"];
const STYLES = ["Casual", "Formal", "Sporty"];
const COLORS = ["Black", "White", "Blue", "Red"];
const PRODUCT_TYPES = {
  Men: ["Shirt", "Shoes", "Jacket", "Trousers", "Hoodie", "Polo"],
  Women: ["Dress", "Heels", "Blouse", "Skirt", "Handbag", "Kurti"],
  Accessories: ["Watch", "Bag", "Belt", "Sunglasses", "Bracelet", "Cap"]
};

export const SHOPS = [
  { id: "shop-1", name: "Urban Fashion", desc: "Trendy casual wear for the city.", imageUrl: "https://images.unsplash.com/photo-1523381210434-271e8be1f52b?auto=format&fit=crop&w=800&q=80" },
  { id: "shop-2", name: "Classic Elite", desc: "Formal and elegant styles.", imageUrl: "https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=800&q=80" },
  { id: "shop-3", name: "Sports Hub", desc: "Gear up for your active lifestyle.", imageUrl: "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=800&q=80" },
  { id: "shop-4", name: "Accessory World", desc: "Premium accessories for everyone.", imageUrl: "https://images.unsplash.com/photo-1512201078372-9c6b2a0d528a?auto=format&fit=crop&w=800&q=80" },
  { id: "shop-5", name: "TrendSetters", desc: "The ultimate mixed fashion collection.", imageUrl: "https://images.unsplash.com/photo-1445205170230-053b83016050?auto=format&fit=crop&w=800&q=80" }
];

function buildFashionItems() {
  const items = [];
  let idCounter = 1;

  for (const shop of SHOPS) {
    const isCasual = shop.id === "shop-1";
    const isFormal = shop.id === "shop-2";
    const isSporty = shop.id === "shop-3";
    const isAccessory = shop.id === "shop-4";

    for (let i = 0; i < 8; i++) {
        let category = CATEGORIES[i % CATEGORIES.length];
        if (isAccessory) {
            category = "Accessories";
        } else if (category === "Accessories") {
            category = i % 2 === 0 ? "Men" : "Women";
        }

        let style = STYLES[i % STYLES.length];
        if (isCasual) style = "Casual";
        if (isFormal) style = "Formal";
        if (isSporty) style = "Sporty";

        let color = COLORS[i % COLORS.length];

        const typeOptions = PRODUCT_TYPES[category] || ["Item"];
        const productType = typeOptions[i % typeOptions.length];
        const productName = `${color} ${style} ${productType}`;

        items.push({
            id: `item-${idCounter}`,
            shopId: shop.id,
            name: productName,
            category,
            style,
            color,
            price: Math.floor(Math.random() * 4000) + 1000, 
        });

        idCounter++;
    }
  }

  return items;
}

export const ALL_ITEMS = buildFashionItems();
