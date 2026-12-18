import dotenv from "dotenv";
import mongoose from "mongoose";
import Product from "./models/Product.js";

dotenv.config();

const products = [
  {
    name: "Arc Lounge Chair",
    category: "Seating",
    price: 1899,
    image: "/assets/p1.png",
    tag: "BESTSELLER",
    stock: 15,
    description: "A sculptural silhouette with an inviting, relaxed seat. Designed to bring a quiet statement to your favourite corner."
  },
  {
    name: "Form Accent Chair",
    category: "Seating",
    price: 1999,
    image: "/assets/p2.png",
    tag: "",
    stock: 12,
    description: "A versatile accent piece that balances clean lines with everyday comfort."
  },
  {
    name: "Studio Chair",
    category: "Seating",
    price: 2799,
    image: "/assets/p3.png",
    tag: "",
    stock: 10,
    description: "Thoughtful proportions and a timeless profile make this an easy addition to considered spaces."
  },
  {
    name: "Luna Dining Chair",
    category: "Seating",
    price: 1999,
    image: "/assets/p4.png",
    tag: "",
    stock: 20,
    description: "A refined dining companion made for long conversations and everyday moments."
  },
  {
    name: "Everyday Lounge",
    category: "Living",
    price: 3999,
    image: "/assets/p5.png",
    tag: "",
    stock: 8,
    description: "Comfort-forward design with a simple, enduring look."
  },
  {
    name: "Sora Accent Seat",
    category: "Seating",
    price: 1999,
    image: "/assets/p6.png",
    tag: "",
    stock: 14,
    description: "A compact statement piece that brings warmth and personality to a room."
  },
  {
    name: "Forma Living Chair",
    category: "Living",
    price: 7999,
    image: "/assets/p7.png",
    tag: "SIGNATURE",
    stock: 6,
    description: "A distinctive piece designed to anchor your living space."
  },
  {
    name: "Haven Occasional",
    category: "Living",
    price: 3999,
    image: "/assets/p8.png",
    tag: "",
    stock: 10,
    description: "An understated design for slower mornings and relaxed evenings."
  },
  {
    name: "Curve Side Piece",
    category: "Decor",
    price: 1999,
    image: "/assets/p9.png",
    tag: "SPECIAL PRICE",
    stock: 18,
    description: "A considered finishing touch for a shelf, corner or bedside."
  },
  {
    name: "Milo Home Accent",
    category: "Decor",
    price: 2999,
    image: "/assets/p10.png",
    tag: "SPECIAL PRICE",
    stock: 12,
    description: "A practical accent with a modern, easy-to-style character."
  },
  {
    name: "Noma Statement",
    category: "Living",
    price: 6999,
    image: "/assets/p11.png",
    tag: "SPECIAL PRICE",
    stock: 7,
    description: "A confident silhouette for spaces that deserve a little extra character."
  },
  {
    name: "Aster Collection",
    category: "Living",
    price: 8999,
    image: "/assets/p12.png",
    tag: "SPECIAL PRICE",
    stock: 5,
    description: "A standout piece designed to bring the room together."
  }
];

async function seedProducts() {
  try {
    await mongoose.connect(process.env.MONGO_URI);
    console.log("MongoDB connected for seeding...");

    await Product.deleteMany({});
    await Product.insertMany(products);

    console.log(`Successfully seeded ${products.length} products!`);
    process.exit(0);
  } catch (error) {
    console.error("Seeding failed:", error.message);
    process.exit(1);
  }
}

seedProducts();