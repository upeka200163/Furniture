import dotenv from 'dotenv'
import mongoose from 'mongoose'
import Product from './models/Product.js'

dotenv.config()

const products = [
  {
    "name": "Arc Lounge Chair",
    "category": "Seating",
    "price": 1899,
    "image": "/assets/p2.png",
    "tag": "BESTSELLER",
    "stock": 15,
    "description": "A sculptural silhouette with an inviting, relaxed seat. Designed to bring a quiet statement to your favourite corner."
  },
  {
    "name": "Form Accent Chair",
    "category": "Seating",
    "price": 1999,
    "image": "/assets/p7.png",
    "tag": "",
    "stock": 12,
    "description": "A versatile accent piece that balances clean lines with everyday comfort."
  },
  {
    "name": "Studio Chair",
    "category": "Seating",
    "price": 2799,
    "image": "/assets/p5.png",
    "tag": "",
    "stock": 10,
    "description": "Thoughtful proportions and a timeless profile make this an easy addition to considered spaces."
  },
  {
    "name": "Luna Dining Chair",
    "category": "Seating",
    "price": 1999,
    "image": "/assets/p8.png",
    "tag": "",
    "stock": 20,
    "description": "A refined dining companion made for long conversations and everyday moments."
  },
  {
    "name": "Everyday Lounge",
    "category": "Living",
    "price": 3999,
    "image": "/assets/p1.png",
    "tag": "",
    "stock": 8,
    "description": "Comfort-forward design with a simple, enduring look."
  },
  {
    "name": "Sora Accent Seat",
    "category": "Seating",
    "price": 1999,
    "image": "/assets/p11.png",
    "tag": "",
    "stock": 14,
    "description": "A compact statement piece that brings warmth and personality to a room."
  },
  {
    "name": "Forma Living Chair",
    "category": "Living",
    "price": 7999,
    "image": "/assets/p4.png",
    "tag": "SIGNATURE",
    "stock": 6,
    "description": "A distinctive piece designed to anchor your living space."
  },
  {
    "name": "Haven Occasional",
    "category": "Living",
    "price": 3999,
    "image": "/assets/p3.png",
    "tag": "",
    "stock": 10,
    "description": "An understated design for slower mornings and relaxed evenings."
  },
  {
    "name": "Curve Side Piece",
    "category": "Decor",
    "price": 1999,
    "image": "/assets/p10.png",
    "tag": "SPECIAL PRICE",
    "stock": 18,
    "description": "A considered finishing touch for a shelf, corner or bedside."
  },
  {
    "name": "Milo Home Accent",
    "category": "Decor",
    "price": 2999,
    "image": "https://images.unsplash.com/photo-1612196808214-b8e1d6145a8c?auto=format&fit=crop&w=900&q=80",
    "tag": "SPECIAL PRICE",
    "stock": 12,
    "description": "A practical accent with a modern, easy-to-style character."
  },
  {
    "name": "Noma Statement",
    "category": "Living",
    "price": 6999,
    "image": "/assets/p9.png",
    "tag": "SPECIAL PRICE",
    "stock": 7,
    "description": "A confident silhouette for spaces that deserve a little extra character."
  },
  {
    "name": "Aster Collection",
    "category": "Living",
    "price": 8999,
    "image": "/assets/p12.png",
    "tag": "SPECIAL PRICE",
    "stock": 5,
    "description": "A standout piece designed to bring the room together."
  },
  {
    "name": "Linden Oak Dining Table",
    "category": "Tables",
    "price": 4999,
    "image": "https://images.unsplash.com/photo-1617806118233-18e1de247200?auto=format&fit=crop&w=900&q=80",
    "tag": "BESTSELLER",
    "stock": 6,
    "description": "Seats six comfortably with a matte natural oil finish and solid oak legs."
  },
  {
    "name": "Pebble Coffee Table",
    "category": "Tables",
    "price": 1899,
    "image": "https://images.unsplash.com/photo-1533090481720-856c6e3c1fdc?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 11,
    "description": "Organic rounded travertine-look top with sturdy timber legs."
  },
  {
    "name": "Cove Round Side Table",
    "category": "Tables",
    "price": 1199,
    "image": "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=900&q=80",
    "tag": "NEW",
    "stock": 15,
    "description": "Compact sculptural side table ideal beside sofas or beds."
  },
  {
    "name": "Arden Console Table",
    "category": "Tables",
    "price": 2699,
    "image": "https://images.unsplash.com/photo-1532372320572-cda25653a26d?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 8,
    "description": "Slim entryway table showcasing clean architectural lines."
  },
  {
    "name": "Sora Platform Bed",
    "category": "Bedroom",
    "price": 6499,
    "image": "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?auto=format&fit=crop&w=900&q=80",
    "tag": "NEW",
    "stock": 6,
    "description": "Minimalist solid walnut bed frame with a soft padded headboard."
  },
  {
    "name": "Lulu Oak Nightstand",
    "category": "Bedroom",
    "price": 1499,
    "image": "https://images.unsplash.com/photo-1532372576444-dda954194ad0?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 14,
    "description": "Two-drawer bedside table with smooth soft-close wooden rails."
  },
  {
    "name": "Breeze Linen Bedside Bench",
    "category": "Bedroom",
    "price": 1999,
    "image": "https://images.unsplash.com/photo-1522771739844-6a9f6d5f14af?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 9,
    "description": "Upholstered bench designed to sit gracefully at the foot of your bed."
  },
  {
    "name": "Ema Six-Drawer Dresser",
    "category": "Bedroom",
    "price": 4599,
    "image": "https://images.unsplash.com/photo-1558997519-83ea9252edf8?auto=format&fit=crop&w=900&q=80",
    "tag": "SIGNATURE",
    "stock": 5,
    "description": "Spacious bedroom dresser featuring recessed brass pulls."
  },
  {
    "name": "Oslo Fluted Sideboard",
    "category": "Storage",
    "price": 4299,
    "image": "https://images.unsplash.com/photo-1595428774223-ef52624120d2?auto=format&fit=crop&w=900&q=80",
    "tag": "POPULAR",
    "stock": 7,
    "description": "Sliding fluted doors concealing generous adjustable shelving."
  },
  {
    "name": "Asta Tall Bookshelf",
    "category": "Storage",
    "price": 2899,
    "image": "https://images.unsplash.com/photo-1594620302200-9a762244a156?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 10,
    "description": "Open timber and matte steel shelving for books and curated objects."
  },
  {
    "name": "Rina Entryway Cabinet",
    "category": "Storage",
    "price": 2499,
    "image": "https://images.unsplash.com/photo-1586023492125-27b2c045efd7?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 8,
    "description": "Compact vertical storage cabinet for calm, clutter-free hallways."
  },
  {
    "name": "Nero Rattan Credenza",
    "category": "Storage",
    "price": 3699,
    "image": "https://images.unsplash.com/photo-1556228453-efd6c1ff04f6?auto=format&fit=crop&w=900&q=80",
    "tag": "SPECIAL PRICE",
    "stock": 6,
    "description": "Natural woven cane fronts paired with a sturdy solid oak frame."
  },
  {
    "name": "Halo Paper Pendant",
    "category": "Lighting",
    "price": 899,
    "image": "https://images.unsplash.com/photo-1513506003901-1e6a229e2d15?auto=format&fit=crop&w=900&q=80",
    "tag": "NEW",
    "stock": 22,
    "description": "Warm diffused rice-paper pendant light for dining or bedrooms."
  },
  {
    "name": "Arc Brass Floor Lamp",
    "category": "Lighting",
    "price": 1599,
    "image": "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 13,
    "description": "Slender brushed brass stem casting a gentle reading glow."
  },
  {
    "name": "Dune Ceramic Table Lamp",
    "category": "Lighting",
    "price": 799,
    "image": "https://images.unsplash.com/photo-1543198126-a8ad8e47fb22?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 19,
    "description": "Textured stoneware base topped with a natural linen shade."
  },
  {
    "name": "Orbit Opal Sconce",
    "category": "Lighting",
    "price": 699,
    "image": "https://images.unsplash.com/photo-1524484485831-a92ffc0de03f?auto=format&fit=crop&w=900&q=80",
    "tag": "",
    "stock": 25,
    "description": "Minimal frosted glass wall light suited for hallways and bedsides."
  },
  {
    "name": "Solstice Ceramic Vase",
    "category": "Decor",
    "price": 899,
    "image": "https://images.unsplash.com/photo-1617076678834-b804507ebf61?auto=format&fit=crop&w=900&q=80",
    "tag": "NEW",
    "stock": 18,
    "description": "A softly sculpted ceramic vase that brings an understated focal point to shelves, consoles and dining tables."
  },
  {
    "name": "Mira Sculptural Mirror",
    "category": "Decor",
    "price": 2499,
    "image": "https://images.unsplash.com/photo-1617228206053-477863025d9c?auto=format&fit=crop&w=900&q=80",
    "tag": "SIGNATURE",
    "stock": 9,
    "description": "A decorative mirror with a refined silhouette, designed to add light and a sense of space to your home."
  }
]

async function seedProducts() {
  try {
    if (!process.env.MONGO_URI) {
      throw new Error('MONGO_URI is missing. Configure server/.env before seeding.')
    }

    await mongoose.connect(process.env.MONGO_URI)
    console.log('MongoDB connected. Updating the Modern Living catalogue...')

    const operations = products.map((product) => ({
      updateOne: {
        filter: { name: product.name },
        update: { $set: { ...product, isActive: true } },
        upsert: true,
      },
    }))

    const result = await Product.bulkWrite(operations, { ordered: true })
    const total = await Product.countDocuments({ isActive: true })
    console.log(`Catalogue updated: ${result.upsertedCount} added, ${result.modifiedCount} updated.`)
    console.log(`Active products in database: ${total}`)
  } catch (error) {
    console.error('Seeding failed:', error.message)
    process.exitCode = 1
  } finally {
    await mongoose.disconnect().catch(() => {})
  }
}

seedProducts()
