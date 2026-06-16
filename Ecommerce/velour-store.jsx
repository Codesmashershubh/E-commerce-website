import { useState, useEffect } from "react";



const PRODUCTS = [
  { id:1,  name:"Slim Fit Oxford Shirt",    brand:"Velour Essentials", category:"Men",   sub:"Shirts",   price:2499, original:3499,  discount:29, rating:4.5, reviews:128, sizes:["S","M","L","XL","XXL"],       colors:["#FFFFFF","#3B82F6","#1E3A5F"], colorNames:["White","Sky Blue","Navy"],    img:"https://images.unsplash.com/photo-1603252109303-2751441dd157?w=500&h=620&fit=crop", desc:"Premium 100% cotton slim-fit oxford shirt. Breathable fabric and tailored cut make it ideal for the office or a weekend brunch. Features a soft spread collar and single button cuffs.", badge:"Best Seller", stock:true },
  { id:2,  name:"Floral Wrap Midi Dress",   brand:"Velour Studio",     category:"Women", sub:"Dresses",  price:3299, original:4999,  discount:34, rating:4.7, reviews:256, sizes:["XS","S","M","L"],             colors:["#FCA5A5","#86EFAC","#FDE68A"], colorNames:["Rose","Sage","Ivory"],       img:"https://images.unsplash.com/photo-1515372039744-b8f02a3ae446?w=500&h=620&fit=crop", desc:"Effortlessly romantic wrap silhouette in a vibrant floral print. The V-neckline and adjustable tie waist flatter every figure. Perfect for garden parties and summer evenings.", badge:"New",         stock:true },
  { id:3,  name:"Slim Denim Jeans",         brand:"Velour Denim",      category:"Men",   sub:"Pants",    price:3999, original:5999,  discount:33, rating:4.6, reviews:342, sizes:["28","30","32","34","36","38"], colors:["#1E40AF","#111827","#6B7280"], colorNames:["Blue","Black","Grey"],       img:"https://images.unsplash.com/photo-1542272604-787c3835535d?w=500&h=620&fit=crop", desc:"The perfect everyday jeans made from premium stretch denim. Five-pocket styling, a comfortable mid-rise, and a slim-tapered leg that works from desk to dinner.", badge:null,         stock:true },
  { id:4,  name:"Oversized Linen Blazer",   brand:"Velour Studio",     category:"Women", sub:"Blazers",  price:5999, original:8999,  discount:33, rating:4.4, reviews:89,  sizes:["XS","S","M","L","XL"],        colors:["#E5E7EB","#D1FAE5","#FEF3C7"], colorNames:["White","Mint","Cream"],     img:"https://images.unsplash.com/photo-1485218126466-d914eca05d03?w=500&h=620&fit=crop", desc:"A relaxed oversized blazer in airy linen blend. Notched lapels, two patch pockets and a single-button front. Style over a slip dress or with straight-leg trousers.", badge:"Trending",     stock:true },
  { id:5,  name:"Graphic Print T-Shirt",    brand:"Velour Street",     category:"Men",   sub:"T-Shirts", price:1299, original:1999,  discount:35, rating:4.3, reviews:512, sizes:["XS","S","M","L","XL","XXL"],  colors:["#FFFFFF","#111827","#DC2626"], colorNames:["White","Black","Red"],       img:"https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500&h=620&fit=crop", desc:"Bold graphic print tee in 100% GOTS-certified organic cotton. Relaxed boxy fit, reinforced crew neck and side seam construction for all-day comfort and lasting shape.", badge:"Sale",        stock:true },
  { id:6,  name:"Pleated Satin Skirt",      brand:"Velour Studio",     category:"Women", sub:"Skirts",   price:2799, original:3999,  discount:30, rating:4.8, reviews:167, sizes:["XS","S","M","L"],             colors:["#E879F9","#818CF8","#FB923C"], colorNames:["Orchid","Lavender","Rust"], img:"https://images.unsplash.com/photo-1583496661160-fb5886a0aaaa?w=500&h=620&fit=crop", desc:"Luxurious satin midi skirt with delicate knife pleating and an elasticated waist. The fluid drape transitions beautifully from a daytime tuck-in to an evening out.", badge:"New",         stock:true },
  { id:7,  name:"Linen Summer Shorts",      brand:"Velour Essentials", category:"Men",   sub:"Shorts",   price:1999, original:2999,  discount:33, rating:4.2, reviews:98,  sizes:["S","M","L","XL","XXL"],       colors:["#D4A574","#4ADE80","#F9FAFB"], colorNames:["Khaki","Olive","White"],    img:"https://images.unsplash.com/photo-1591195853828-11db59a44f43?w=500&h=620&fit=crop", desc:"Lightweight garment-dyed linen shorts for summer adventures. Relaxed fit with a mid-rise, two side pockets, and a woven belt loop waistband.", badge:null,         stock:true },
  { id:8,  name:"Satin Slip Dress",         brand:"Velour Luxe",       category:"Women", sub:"Dresses",  price:4499, original:6999,  discount:36, rating:4.9, reviews:203, sizes:["XS","S","M","L"],             colors:["#FDE68A","#FCA5A5","#818CF8"], colorNames:["Gold","Blush","Periwinkle"],img:"https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=500&h=620&fit=crop", desc:"Elegant bias-cut slip dress in liquid satin. Adjustable spaghetti straps, a delicate lace trim and a mid-thigh slit. Pairs effortlessly over a turtleneck or alone.", badge:"Best Seller", stock:true },
  { id:9,  name:"Merino Wool Crewneck",     brand:"Velour Essentials", category:"Men",   sub:"Knitwear", price:4999, original:6999,  discount:29, rating:4.6, reviews:145, sizes:["S","M","L","XL","XXL"],       colors:["#292524","#7C3AED","#065F46"], colorNames:["Charcoal","Plum","Forest"], img:"https://images.unsplash.com/photo-1614449886338-13a6a5bc56c1?w=500&h=620&fit=crop", desc:"Ultra-fine 18.5-micron merino wool crewneck. Naturally temperature-regulating and machine washable. The relaxed fit and ribbed details add a timeless, refined touch.", badge:null,         stock:true },
  { id:10, name:"Open Knit Cardigan",       brand:"Velour Studio",     category:"Women", sub:"Knitwear", price:3599, original:4999,  discount:28, rating:4.5, reviews:178, sizes:["XS","S","M","L","XL"],        colors:["#FCA5A5","#A7F3D0","#E5E7EB"], colorNames:["Dusty Rose","Mint","Ecru"], img:"https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=500&h=620&fit=crop", desc:"Cosy open-front cardigan in a cotton-linen blend. Dropped shoulders, patch pockets and a longline silhouette. Layers beautifully over everything from slip dresses to wide-leg trousers.", badge:"Trending",     stock:true },
  { id:11, name:"Tailored Chino Trousers",  brand:"Velour Essentials", category:"Men",   sub:"Pants",    price:3499, original:4999,  discount:30, rating:4.4, reviews:221, sizes:["28","30","32","34","36"],      colors:["#D4A574","#6B7280","#111827"], colorNames:["Camel","Grey","Black"],     img:"https://images.unsplash.com/photo-1594938298603-c8148c4b4aaf?w=500&h=620&fit=crop", desc:"Impeccably tailored chinos in four-way stretch cotton. Flat-front cut with a slim-straight leg and hidden elasticated waistband. Smart-casual perfection for any occasion.", badge:null,         stock:true },
  { id:12, name:"Vegan Leather Jacket",     brand:"Velour Street",     category:"Women", sub:"Jackets",  price:7999, original:12999, discount:38, rating:4.7, reviews:94,  sizes:["XS","S","M","L","XL"],        colors:["#111827","#7C3AED","#92400E"], colorNames:["Black","Violet","Cognac"],  img:"https://images.unsplash.com/photo-1551537482-f2075a1d41f2?w=500&h=620&fit=crop", desc:"Edgy yet versatile moto jacket in premium vegan leather. Asymmetric front zip, quilted shoulders, and silver hardware. A true wardrobe investment that only gets better with age.", badge:"Sale",        stock:true },
  { id:13, name:"Classic Polo Shirt",       brand:"Velour Essentials", category:"Men",   sub:"Shirts",   price:1999, original:2799,  discount:29, rating:4.3, reviews:389, sizes:["S","M","L","XL","XXL"],       colors:["#FFFFFF","#0F766E","#1E40AF"], colorNames:["White","Teal","Blue"],      img:"https://images.unsplash.com/photo-1507680434567-4490d8c7b5a4?w=500&h=620&fit=crop", desc:"Classic polo in breathable piqué cotton with a three-button placket and ribbed collar and cuffs. A timeless design updated with a modern slim fit.", badge:null,         stock:true },
  { id:14, name:"Wide-Leg Linen Trousers",  brand:"Velour Studio",     category:"Women", sub:"Pants",    price:3299, original:4599,  discount:28, rating:4.6, reviews:132, sizes:["XS","S","M","L","XL"],        colors:["#F9FAFB","#111827","#D4A574"], colorNames:["Cream","Black","Camel"],    img:"https://images.unsplash.com/photo-1509631179647-0177331693ae?w=500&h=620&fit=crop", desc:"Elegant wide-leg trousers in premium linen-viscose crepe. High rise with a fluid, palazzo silhouette. The fluid drape elongates the leg and works for both day and evening.", badge:"New",         stock:true },
  { id:15, name:"Satin Bomber Jacket",      brand:"Velour Street",     category:"Men",   sub:"Jackets",  price:5999, original:8999,  discount:33, rating:4.5, reviews:167, sizes:["S","M","L","XL","XXL"],       colors:["#111827","#065F46","#92400E"], colorNames:["Black","Olive","Brown"],    img:"https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=500&h=620&fit=crop", desc:"A modern satin bomber with a relaxed silhouette and contrast ribbed trim. Features two side zip pockets, a chest welt pocket and a full-zip front.", badge:"Trending",     stock:true },
  { id:16, name:"Boho Maxi Dress",          brand:"Velour Studio",     category:"Women", sub:"Dresses",  price:4299, original:5999,  discount:28, rating:4.8, reviews:219, sizes:["XS","S","M","L","XL"],        colors:["#FFFBEB","#FEE2E2","#ECFDF5"], colorNames:["Ivory","Blush","Mint"],     img:"https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=500&h=620&fit=crop", desc:"Free-spirited boho maxi in a lightweight cotton voile with an all-over print. Tiered skirt, smocked waist, and billowing sleeves. Perfect for beach days and festival looks.", badge:"Best Seller", stock:true },

  // ── Kids ─────────────────────────────────────────────
  { id:17, name:"Dino Print Tee",           brand:"Velour Kids",       category:"Kids",  sub:"T-Shirts", price:599,  original:999,   discount:40, rating:4.8, reviews:312, sizes:["2Y","4Y","6Y","8Y","10Y"],    colors:["#FFFFFF","#BBF7D0","#FDE68A"], colorNames:["White","Mint","Yellow"],    img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=620&fit=crop", desc:"Fun all-over dino print tee made from 100% soft combed cotton. Pre-shrunk, tagless and super gentle on sensitive skin. A playground favourite that survives wash after wash.", badge:"Best Seller", stock:true },
  { id:18, name:"Rainbow Hoodie",           brand:"Velour Kids",       category:"Kids",  sub:"Hoodies",  price:1199, original:1999,  discount:40, rating:4.9, reviews:228, sizes:["2Y","4Y","6Y","8Y","10Y","12Y"], colors:["#FCA5A5","#93C5FD","#FDE68A"], colorNames:["Pink","Blue","Yellow"],   img:"https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=500&h=620&fit=crop", desc:"Cosy fleece-lined hoodie with a bold rainbow chest print and kangaroo pocket. Made from a sustainable cotton-polyester blend that stays soft wash after wash.", badge:"New",         stock:true },
  { id:19, name:"Floral Frock",             brand:"Velour Kids",       category:"Kids",  sub:"Dresses",  price:899,  original:1499,  discount:40, rating:4.7, reviews:189, sizes:["2Y","4Y","6Y","8Y","10Y"],    colors:["#FCA5A5","#86EFAC","#E9D5FF"], colorNames:["Rose","Sage","Lavender"],   img:"https://images.unsplash.com/photo-1476234251651-f353703a034d?w=500&h=620&fit=crop", desc:"Adorable floral frock with a smocked bodice, puff sleeves and a flared skirt. Made from breathable cotton poplin, it's perfect for birthday parties and family outings.", badge:"New",         stock:true },
  { id:20, name:"Cargo Joggers",            brand:"Velour Kids",       category:"Kids",  sub:"Pants",    price:799,  original:1299,  discount:38, rating:4.6, reviews:143, sizes:["4Y","6Y","8Y","10Y","12Y"],   colors:["#6B7280","#111827","#D4A574"], colorNames:["Grey","Black","Tan"],       img:"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=500&h=620&fit=crop", desc:"Comfortable cargo-style joggers with an elasticated waist, tapered leg and multiple pockets. Made from a soft stretch-cotton blend — built for adventure and easy movement.", badge:null,         stock:true },
  { id:21, name:"Star Print Pyjama Set",    brand:"Velour Kids",       category:"Kids",  sub:"Sleepwear",price:999,  original:1699,  discount:41, rating:4.9, reviews:276, sizes:["2Y","4Y","6Y","8Y","10Y"],    colors:["#1E3A5F","#111827","#7C3AED"], colorNames:["Navy","Midnight","Purple"], img:"https://images.unsplash.com/photo-1545327793-e4ce1edafbbc?w=500&h=620&fit=crop", desc:"Dreamy star-print pyjama set in ultra-soft 100% brushed cotton. Long-sleeved top and full-length bottoms with an elasticated waist — perfect for bedtime adventures.", badge:"Trending",     stock:true },
  { id:22, name:"Striped School Shirt",     brand:"Velour Kids",       category:"Kids",  sub:"Shirts",   price:699,  original:1099,  discount:36, rating:4.5, reviews:98,  sizes:["4Y","6Y","8Y","10Y","12Y"],   colors:["#FFFFFF","#DBEAFE","#FEF3C7"], colorNames:["White","Blue","Yellow"],    img:"https://images.unsplash.com/photo-1519238263530-99bdd11df2ea?w=500&h=620&fit=crop", desc:"Neat striped school shirt in wrinkle-resistant cotton-blend. Easy-care fabric, reinforced buttons and a comfortable regular fit — the ultimate everyday school staple.", badge:null,         stock:true },
  { id:23, name:"Puffer Jacket (Kids)",     brand:"Velour Kids",       category:"Kids",  sub:"Jackets",  price:1999, original:3499,  discount:43, rating:4.8, reviews:167, sizes:["4Y","6Y","8Y","10Y","12Y"],   colors:["#EF4444","#3B82F6","#111827"], colorNames:["Red","Blue","Black"],       img:"https://images.unsplash.com/photo-1471286174890-9c112ffca5b4?w=500&h=620&fit=crop", desc:"Lightweight recycled-fill puffer jacket that packs down into its own pocket. Water-resistant outer shell, ribbed cuffs and a cosy fleece-lined collar for extra warmth.", badge:"Sale",        stock:true },
  { id:24, name:"Dungaree Dress",           brand:"Velour Kids",       category:"Kids",  sub:"Dresses",  price:1099, original:1799,  discount:39, rating:4.7, reviews:134, sizes:["2Y","4Y","6Y","8Y"],          colors:["#1E40AF","#111827","#D4A574"], colorNames:["Denim Blue","Black","Tan"], img:"https://images.unsplash.com/photo-1476234251651-f353703a034d?w=500&h=620&fit=crop", desc:"Versatile denim dungaree dress with adjustable straps, a bib front and roomy side pockets. Pair with a tee and sneakers for a classic effortless look.", badge:"Best Seller", stock:true },

  // ── Accessories ──────────────────────────────────────
  { id:25, name:"Woven Leather Belt",       brand:"Velour Luxe",       category:"Accessories", sub:"Belts",       price:1299, original:1999,  discount:35, rating:4.6, reviews:188, sizes:["S","M","L","XL"],       colors:["#92400E","#111827","#6B7280"], colorNames:["Tan","Black","Grey"],       img:"https://images.unsplash.com/photo-1624222247344-550fb60583dc?w=500&h=620&fit=crop", desc:"Hand-woven genuine leather belt with a polished gold-tone buckle. Full-grain hide that ages beautifully, developing a rich patina over time. A finishing touch for any outfit.", badge:null,         stock:true },
  { id:26, name:"Silk Square Scarf",        brand:"Velour Luxe",       category:"Accessories", sub:"Scarves",     price:1899, original:2999,  discount:37, rating:4.8, reviews:221, sizes:["One Size"],             colors:["#FDE68A","#FCA5A5","#818CF8"], colorNames:["Gold","Blush","Lilac"],     img:"https://images.unsplash.com/photo-1601924994987-69e26d50dc26?w=500&h=620&fit=crop", desc:"Luxurious 90×90cm silk-twill square scarf with a hand-rolled border. Wear it as a headband, neck tie, bag charm, or classic headsquare — the possibilities are endless.", badge:"Best Seller", stock:true },
  { id:27, name:"Oversized Sunglasses",     brand:"Velour Street",     category:"Accessories", sub:"Eyewear",     price:2499, original:3999,  discount:38, rating:4.5, reviews:156, sizes:["One Size"],             colors:["#111827","#92400E","#FDE68A"], colorNames:["Black","Tortoise","Gold"],  img:"https://images.unsplash.com/photo-1572635196237-14b3f281503f?w=500&h=620&fit=crop", desc:"Oversized cat-eye sunglasses with UV400-protected polycarbonate lenses and a lightweight acetate frame. Instantly elevates any look from casual to editorial.", badge:"New",         stock:true },
  { id:28, name:"Structured Tote Bag",      brand:"Velour Luxe",       category:"Accessories", sub:"Bags",        price:4999, original:7999,  discount:38, rating:4.9, reviews:302, sizes:["One Size"],             colors:["#D4A574","#111827","#FFFFFF"], colorNames:["Camel","Black","White"],    img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=620&fit=crop", desc:"Sculptural structured tote in pebbled vegan leather. Roomy interior with a zip-top closure, interior pockets and gold-tone hardware. Commuter-ready and weekend-worthy.", badge:"Trending",     stock:true },
  { id:29, name:"Beaded Pearl Necklace",    brand:"Velour Luxe",       category:"Accessories", sub:"Jewellery",   price:1599, original:2499,  discount:36, rating:4.7, reviews:247, sizes:["One Size"],             colors:["#FFFFFF","#FDE68A","#FCA5A5"], colorNames:["Pearl","Gold","Blush"],     img:"https://images.unsplash.com/photo-1611085583191-a3b181a88401?w=500&h=620&fit=crop", desc:"Elegant multi-strand beaded necklace in lustrous faux pearl with a gold-tone lobster clasp. Adjustable length from 42cm to 52cm — perfect layered or worn alone.", badge:"New",         stock:true },
  { id:30, name:"Canvas Crossbody Bag",     brand:"Velour Street",     category:"Accessories", sub:"Bags",        price:1799, original:2799,  discount:36, rating:4.4, reviews:134, sizes:["One Size"],             colors:["#D4A574","#6B7280","#111827"], colorNames:["Sand","Slate","Black"],     img:"https://images.unsplash.com/photo-1548036328-c9fa89d128fa?w=500&h=620&fit=crop", desc:"Minimalist waxed canvas crossbody with an adjustable webbing strap, exterior zip pocket and a secure magnetic snap closure. Water-resistant and built for daily adventures.", badge:null,         stock:true },
  { id:31, name:"Wide-Brim Straw Hat",      brand:"Velour Studio",     category:"Accessories", sub:"Hats",        price:1499, original:2299,  discount:35, rating:4.6, reviews:189, sizes:["One Size"],             colors:["#D4A574","#111827","#FFFFFF"], colorNames:["Natural","Black","White"],  img:"https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&h=620&fit=crop", desc:"Hand-woven natural seagrass wide-brim hat with a grosgrain ribbon band. UPF 50+ protection in a classic shape that channels effortless summer style.", badge:"Sale",        stock:true },
  { id:32, name:"Gold Hoop Earrings Set",   brand:"Velour Luxe",       category:"Accessories", sub:"Jewellery",   price:999,  original:1699,  discount:41, rating:4.8, reviews:312, sizes:["One Size"],             colors:["#FDE68A","#C0C0C0","#92400E"], colorNames:["Gold","Silver","Rose Gold"], img:"https://images.unsplash.com/photo-1535632066927-ab7c9ab60908?w=500&h=620&fit=crop", desc:"Set of three graduated hoop earrings (15mm, 25mm, 40mm) in tarnish-resistant 18k gold-plated brass. Hypoallergenic posts — mix, match and stack to your heart's desire.", badge:"Best Seller", stock:true },

  // ── Extra Sale items (cross-category) ────────────────
  { id:33, name:"Satin Pyjama Set (Women)", brand:"Velour Luxe",       category:"Women", sub:"Sleepwear", price:2199, original:4499,  discount:51, rating:4.9, reviews:398, sizes:["XS","S","M","L","XL"],        colors:["#FDE68A","#FCA5A5","#818CF8"], colorNames:["Champagne","Blush","Lilac"], img:"https://images.unsplash.com/photo-1631382040979-7c47e2c5b1e0?w=500&h=620&fit=crop", desc:"Silky smooth satin pyjama set with a relaxed long-sleeve top and matching drawstring trousers. Soft, breathable and luxuriously comfortable — elevated loungewear at its finest.", badge:"Sale",        stock:true },
  { id:34, name:"Ribbed Crop Tank",         brand:"Velour Street",     category:"Women", sub:"Tops",     price:799,  original:1599,  discount:50, rating:4.6, reviews:267, sizes:["XS","S","M","L","XL"],        colors:["#FFFFFF","#111827","#FCA5A5"], colorNames:["White","Black","Blush"],    img:"https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=500&h=620&fit=crop", desc:"Super-soft ribbed crop tank in a stretch-cotton modal blend. Slim fit with a scoop neck, raw-hem hem and lettuce-edge detail. The essential layering piece for every wardrobe.", badge:"Sale",        stock:true },
  { id:35, name:"Track Pants (Men)",        brand:"Velour Street",     category:"Men",   sub:"Pants",    price:1499, original:3199,  discount:53, rating:4.5, reviews:178, sizes:["S","M","L","XL","XXL"],       colors:["#111827","#6B7280","#065F46"], colorNames:["Black","Slate","Forest"],   img:"https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=500&h=620&fit=crop", desc:"Relaxed-fit track pants in a brushed French terry cotton blend. Features an elasticated waistband with a drawstring, tapered leg and two deep side pockets.", badge:"Sale",        stock:true },
  { id:36, name:"Leather Sneakers",         brand:"Velour Street",     category:"Men",   sub:"Footwear", price:3999, original:7999,  discount:50, rating:4.7, reviews:213, sizes:["6","7","8","9","10","11"],     colors:["#FFFFFF","#111827","#D4A574"], colorNames:["White","Black","Tan"],      img:"https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500&h=620&fit=crop", desc:"Clean minimal leather low-top sneakers with a cushioned insole and durable rubber sole. The silhouette is inspired by archive basketball shoes — timeless off-court style.", badge:"Sale",        stock:true },
  { id:37, name:"Chunky Knit Beanie",       brand:"Velour Essentials", category:"Accessories", sub:"Hats",   price:699,  original:1299,  discount:46, rating:4.7, reviews:156, sizes:["One Size"],             colors:["#292524","#FCA5A5","#FDE68A"], colorNames:["Charcoal","Dusty Rose","Mustard"], img:"https://images.unsplash.com/photo-1556306535-0f09a537f0a3?w=500&h=620&fit=crop", desc:"Cosy oversized beanie in a chunky rib knit. Made from a premium wool-acrylic blend, it's warm, stretchy and seriously stylish. One-size-fits-all with a slouchy, relaxed shape.", badge:"Sale",        stock:true },
  { id:38, name:"Floral Midi Dress (Kids)", brand:"Velour Kids",       category:"Kids",  sub:"Dresses",  price:749,  original:1499,  discount:50, rating:4.8, reviews:142, sizes:["2Y","4Y","6Y","8Y","10Y"],    colors:["#FCA5A5","#86EFAC","#FDE68A"], colorNames:["Rose","Sage","Lemon"],      img:"https://images.unsplash.com/photo-1476234251651-f353703a034d?w=500&h=620&fit=crop", desc:"Sweet floral midi dress with a tiered skirt and bow-tie back. Made from breathable cotton lawn with a delicate all-over print — perfect for birthdays, picnics and everything in between.", badge:"Sale",        stock:true },
];

const TICKER = ["🚚 FREE SHIPPING ON ORDERS ABOVE ₹999","✨ NEW ARRIVALS EVERY FRIDAY","🎉 SUMMER SALE — UP TO 50% OFF","💳 EMI ON ALL ORDERS ABOVE ₹2999","🌿 SUSTAINABLE FASHION — SHOP CONSCIOUS","↩️ 30-DAY HASSLE-FREE RETURNS"];

// ═══════════════════════════════════════════════════════
// /src/utils/helpers.js
// ═══════════════════════════════════════════════════════
const fmt   = n => "₹" + n.toLocaleString("en-IN");
const ordId = () => "VL" + Date.now().toString().slice(-8).toUpperCase();
const delDate = () => { const d = new Date(); d.setDate(d.getDate()+5); return d.toLocaleDateString("en-IN",{weekday:"long",month:"long",day:"numeric"}); };
const imgFallback = e => { e.target.style.display="none"; e.target.nextSibling && (e.target.nextSibling.style.display="flex"); };

// ═══════════════════════════════════════════════════════
// /src/components/icons.jsx — Inline SVG Icons
// ═══════════════════════════════════════════════════════
const Ico = {
  Search:   <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8"/><line x1="21" y1="21" x2="16.65" y2="16.65"/></svg>,
  Cart:     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M6 2L3 6v14a2 2 0 002 2h14a2 2 0 002-2V6l-3-4z"/><line x1="3" y1="6" x2="21" y2="6"/><path d="M16 10a4 4 0 01-8 0"/></svg>,
  Heart:    (f) => <svg width="20" height="20" fill={f?"currentColor":"none"} stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/></svg>,
  User:     <svg width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path d="M20 21v-2a4 4 0 00-4-4H8a4 4 0 00-4 4v2"/><circle cx="12" cy="7" r="4"/></svg>,
  X:        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg>,
  Minus:    <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  Plus:     <svg width="14" height="14" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><line x1="12" y1="5" x2="12" y2="19"/><line x1="5" y1="12" x2="19" y2="12"/></svg>,
  ChevR:    <svg width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="9 18 15 12 9 6"/></svg>,
  Menu:     <svg width="22" height="22" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="3" y1="6" x2="21" y2="6"/><line x1="3" y1="12" x2="21" y2="12"/><line x1="3" y1="18" x2="21" y2="18"/></svg>,
  Check:    <svg width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"/></svg>,
  Filter:   <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><line x1="4" y1="6" x2="20" y2="6"/><line x1="8" y1="12" x2="16" y2="12"/><line x1="10" y1="18" x2="14" y2="18"/></svg>,
  Star:     (f) => <svg width="13" height="13" fill={f?"#F59E0B":"#E5E7EB"} viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>,
  Truck:    <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="1" y="3" width="15" height="13"/><polygon points="16 8 20 8 23 11 23 16 16 16 16 8"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/></svg>,
};

// ═══════════════════════════════════════════════════════
// /src/components/Toast.jsx
// ═══════════════════════════════════════════════════════
function Toast({ toasts }) {
  return (
    <div style={{ position:"fixed", bottom:24, right:24, zIndex:9999, display:"flex", flexDirection:"column", gap:8 }}>
      {toasts.map(t => (
        <div key={t.id} style={{ background:"#111", color:"#fff", padding:"12px 20px", borderRadius:14, boxShadow:"0 8px 32px rgba(0,0,0,0.18)", display:"flex", alignItems:"center", gap:10, fontSize:14, fontWeight:500, animation:"slideUp 0.3s ease" }}>
          <span style={{ color:"#4ADE80", fontSize:16 }}>✓</span>{t.message}
        </div>
      ))}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/components/StarRating.jsx
// ═══════════════════════════════════════════════════════
function StarRating({ rating, lg }) {
  const s = lg ? 16 : 13;
  return (
    <div style={{ display:"flex", gap:2 }}>
      {[1,2,3,4,5].map(i => {
        const filled = i <= Math.round(rating);
        return <svg key={i} width={s} height={s} fill={filled?"#F59E0B":"#E5E7EB"} viewBox="0 0 24 24"><polygon points="12 2 15.09 8.26 22 9.27 17 14.14 18.18 21.02 12 17.77 5.82 21.02 7 14.14 2 9.27 8.91 8.26 12 2"/></svg>;
      })}
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/components/ProductCard.jsx
// ═══════════════════════════════════════════════════════
function ProductCard({ p, onAdd, onWish, onClick, wishlisted }) {
  const [hov, setHov] = useState(false);
  const badgeColor = p.badge==="Sale"?"#EF4444":p.badge==="New"?"#10B981":"#F59E0B";
  const badgeTxt   = p.badge==="Sale"||p.badge==="New"?"#fff":"#111";
  return (
    <div onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}
      style={{ background:"#fff", borderRadius:20, overflow:"hidden", cursor:"pointer", transition:"box-shadow .25s", boxShadow:hov?"0 16px 48px rgba(0,0,0,.12)":"0 2px 12px rgba(0,0,0,.06)" }}>
      {/* Image */}
      <div style={{ position:"relative", aspectRatio:"3/4", overflow:"hidden", background:"#F3F4F6" }} onClick={onClick}>
        <img src={p.img} alt={p.name} onError={imgFallback}
          style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .5s", transform:hov?"scale(1.07)":"scale(1)" }}/>
        <div style={{ display:"none", position:"absolute", inset:0, alignItems:"center", justifyContent:"center", background:"#e5e7eb", fontSize:13, color:"#9CA3AF" }}>No Image</div>
        {/* Badges */}
        <div style={{ position:"absolute", top:10, left:10, display:"flex", flexDirection:"column", gap:5 }}>
          {p.badge && <span style={{ background:badgeColor, color:badgeTxt, fontSize:10, fontWeight:700, padding:"4px 9px", borderRadius:20 }}>{p.badge}</span>}
          <span style={{ background:"rgba(255,255,255,.92)", color:"#EF4444", fontSize:10, fontWeight:700, padding:"4px 9px", borderRadius:20 }}>{p.discount}% OFF</span>
        </div>
        {/* Wishlist */}
        <button onClick={e=>{e.stopPropagation();onWish();}}
          style={{ position:"absolute", top:10, right:10, background:wishlisted?"#FEE2E2":"rgba(255,255,255,.85)", border:"none", borderRadius:"50%", width:36, height:36, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:wishlisted?"#EF4444":"#9CA3AF", opacity:hov||wishlisted?1:0, transition:"opacity .2s" }}>
          {Ico.Heart(wishlisted)}
        </button>
        {/* Quick Add overlay */}
        <div onClick={e=>{e.stopPropagation();onAdd();}}
          style={{ position:"absolute", bottom:0, left:0, right:0, background:"#111", color:"#fff", textAlign:"center", padding:"13px", fontSize:13, fontWeight:600, transition:"transform .3s", transform:hov?"translateY(0)":"translateY(100%)", cursor:"pointer", letterSpacing:.3 }}>
          Quick Add to Cart
        </div>
      </div>
      {/* Info */}
      <div style={{ padding:"14px 16px" }} onClick={onClick}>
        <p style={{ fontSize:10, color:"#C8963E", fontWeight:600, marginBottom:3, letterSpacing:.5 }}>{p.brand}</p>
        <h3 style={{ fontSize:13, fontWeight:600, color:"#111", marginBottom:7, lineHeight:1.35, WebkitLineClamp:2, WebkitBoxOrient:"vertical", overflow:"hidden", display:"-webkit-box" }}>{p.name}</h3>
        <StarRating rating={p.rating}/>
        <p style={{ fontSize:11, color:"#9CA3AF", marginTop:2, marginBottom:6 }}>({p.reviews})</p>
        <div style={{ display:"flex", alignItems:"center", gap:8 }}>
          <span style={{ fontWeight:700, color:"#111", fontSize:15 }}>{fmt(p.price)}</span>
          <span style={{ fontSize:12, color:"#9CA3AF", textDecoration:"line-through" }}>{fmt(p.original)}</span>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/components/Navbar.jsx
// ═══════════════════════════════════════════════════════
function Navbar({ nav, cart, wishlist, user, setSearch }) {
  const [q, setQ]         = useState("");
  const [menuOpen, setMO] = useState(false);
  const [scrolled, setSc] = useState(false);
  const cartCount = cart.reduce((s,i)=>s+i.qty,0);

  useEffect(()=>{
    const fn = ()=>setSc(window.scrollY>10);
    window.addEventListener("scroll",fn);
    return ()=>window.removeEventListener("scroll",fn);
  },[]);

  const doSearch = e => { e.preventDefault(); if(q.trim()){ setSearch(q.trim()); nav("products",{search:q.trim()}); setQ(""); } };

  const navLinks = ["Women","Men","Kids","Accessories","Sale"];

  return (
    <header style={{ position:"fixed", top:0, left:0, right:0, zIndex:1000, fontFamily:"Inter,sans-serif" }}>
      {/* Ticker */}
      <div style={{ background:"#111", color:"#fff", overflow:"hidden", padding:"8px 0", position:"relative" }}>
        <div style={{ display:"flex", gap:80, whiteSpace:"nowrap", animation:"marquee 35s linear infinite", width:"max-content" }}>
          {[...TICKER,...TICKER].map((t,i)=><span key={i} style={{ fontSize:11, fontWeight:500, letterSpacing:.6 }}>{t}</span>)}
        </div>
      </div>
      {/* Main bar */}
      <div style={{ background:"#fff", boxShadow:scrolled?"0 2px 20px rgba(0,0,0,.08)":"0 1px 0 #F3F4F6", padding:"0 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", display:"flex", alignItems:"center", gap:12, height:64 }}>
          {/* Logo */}
          <button onClick={()=>nav("home")} style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:"#111", letterSpacing:-1, border:"none", background:"none", cursor:"pointer", marginRight:8, flexShrink:0 }}>
            VELOUR
          </button>
          {/* Nav links desktop */}
          <nav style={{ display:"flex", gap:24, alignItems:"center" }} className="hide-mobile">
            {navLinks.map(l=>(
              <button key={l} onClick={()=>nav("products",{category:l})}
                style={{ fontSize:13, fontWeight:500, color:l==="Sale"?"#EF4444":"#444", border:"none", background:"none", cursor:"pointer", transition:"color .15s", padding:"4px 0" }}
                onMouseEnter={e=>e.target.style.color=l==="Sale"?"#DC2626":"#C8963E"}
                onMouseLeave={e=>e.target.style.color=l==="Sale"?"#EF4444":"#444"}>
                {l}
              </button>
            ))}
          </nav>
          {/* Search */}
          <form onSubmit={doSearch} style={{ flex:1, maxWidth:400, margin:"0 auto" }} className="hide-mobile">
            <div style={{ position:"relative" }}>
              <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search clothes, brands…"
                style={{ width:"100%", background:"#F7F7F5", border:"1.5px solid transparent", borderRadius:50, padding:"10px 40px 10px 18px", fontSize:13, color:"#111", outline:"none", boxSizing:"border-box", transition:"border-color .2s" }}
                onFocus={e=>e.target.style.borderColor="#C8963E"} onBlur={e=>e.target.style.borderColor="transparent"}/>
              <button type="submit" style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"#666", cursor:"pointer", display:"flex" }}>{Ico.Search}</button>
            </div>
          </form>
          {/* Icons */}
          <div style={{ display:"flex", alignItems:"center", gap:4, marginLeft:"auto" }}>
            <button onClick={()=>user?nav("profile"):nav("login")}
              style={{ padding:"8px", background:"none", border:"none", color:"#444", cursor:"pointer", borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center" }}
              title={user?user.name:"Sign In"}>
              {Ico.User}
            </button>
            <button onClick={()=>nav("wishlist")} style={{ position:"relative", padding:"8px", background:"none", border:"none", color:"#444", cursor:"pointer", borderRadius:8, display:"flex" }}>
              {Ico.Heart(false)}
              {wishlist.length>0&&<span style={{ position:"absolute", top:2, right:2, background:"#EF4444", color:"#fff", fontSize:9, fontWeight:700, minWidth:16, height:16, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>{wishlist.length}</span>}
            </button>
            <button onClick={()=>nav("cart")} style={{ position:"relative", padding:"8px", background:"none", border:"none", color:"#444", cursor:"pointer", borderRadius:8, display:"flex" }}>
              {Ico.Cart}
              {cartCount>0&&<span style={{ position:"absolute", top:2, right:2, background:"#C8963E", color:"#fff", fontSize:9, fontWeight:700, minWidth:16, height:16, borderRadius:8, display:"flex", alignItems:"center", justifyContent:"center", padding:"0 3px" }}>{cartCount}</span>}
            </button>
            <button onClick={()=>setMO(!menuOpen)} style={{ padding:"8px", background:"none", border:"none", color:"#444", cursor:"pointer", display:"none", borderRadius:8 }} className="show-mobile">
              {Ico.Menu}
            </button>
          </div>
        </div>
        {/* Mobile menu */}
        {menuOpen&&(
          <div style={{ borderTop:"1px solid #F3F4F6", padding:"16px 0 20px" }}>
            <form onSubmit={e=>{doSearch(e);setMO(false);}} style={{ marginBottom:16 }}>
              <div style={{ position:"relative" }}>
                <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search…"
                  style={{ width:"100%", background:"#F7F7F5", border:"none", borderRadius:50, padding:"10px 40px 10px 18px", fontSize:13, outline:"none", boxSizing:"border-box" }}/>
                <button type="submit" style={{ position:"absolute", right:12, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"#666", cursor:"pointer", display:"flex" }}>{Ico.Search}</button>
              </div>
            </form>
            {navLinks.map(l=>(
              <button key={l} onClick={()=>{nav("products",{category:l});setMO(false);}}
                style={{ display:"block", width:"100%", textAlign:"left", padding:"12px 4px", fontSize:14, fontWeight:500, color:l==="Sale"?"#EF4444":"#333", border:"none", borderBottom:"1px solid #F3F4F6", background:"none", cursor:"pointer" }}>
                {l}
              </button>
            ))}
          </div>
        )}
      </div>
    </header>
  );
}

// ═══════════════════════════════════════════════════════
// /src/components/Footer.jsx
// ═══════════════════════════════════════════════════════
function Footer({ nav }) {
  const cols = [
    { title:"Shop",    links:["Women","Men","Kids","Accessories","Sale","New Arrivals"] },
    { title:"Help",    links:["Size Guide","Track Order","Returns","FAQs","Contact Us","Shipping Info"] },
    { title:"Company", links:["About Us","Careers","Press","Sustainability","Affiliates","Blog"] },
  ];
  return (
    <footer style={{ background:"#0F0F0F", color:"#fff", padding:"60px 24px 32px", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ display:"grid", gridTemplateColumns:"2fr 1fr 1fr 1fr", gap:40, marginBottom:48 }} className="footer-grid">
          {/* Brand */}
          <div>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:900, marginBottom:12 }}>VELOUR</h2>
            <p style={{ fontSize:13, color:"#888", lineHeight:1.7, maxWidth:260, marginBottom:20 }}>Premium fashion for the modern individual. Curated collections, unbeatable quality, delivered to your door.</p>
            <div style={{ display:"flex", gap:10 }}>
              {["📸","𝕏","📘","▶️"].map((ic,i)=>(
                <div key={i} style={{ width:36, height:36, background:"#1F1F1F", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", fontSize:14 }}>{ic}</div>
              ))}
            </div>
          </div>
          {/* Link columns */}
          {cols.map(col=>(
            <div key={col.title}>
              <h4 style={{ fontSize:12, fontWeight:700, letterSpacing:.8, textTransform:"uppercase", marginBottom:16, color:"#ccc" }}>{col.title}</h4>
              <ul style={{ listStyle:"none", padding:0, margin:0, display:"flex", flexDirection:"column", gap:10 }}>
                {col.links.map(l=>(
                  <li key={l}><button style={{ fontSize:13, color:"#666", border:"none", background:"none", cursor:"pointer", padding:0, textAlign:"left", transition:"color .15s" }}
                    onMouseEnter={e=>e.target.style.color="#C8963E"} onMouseLeave={e=>e.target.style.color="#666"}>{l}</button></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        {/* Bottom */}
        <div style={{ borderTop:"1px solid #1F1F1F", paddingTop:24, display:"flex", flexWrap:"wrap", gap:16, alignItems:"center", justifyContent:"space-between" }}>
          <p style={{ fontSize:12, color:"#555" }}>© 2025 Velour Fashion Pvt. Ltd. All rights reserved.</p>
          <div style={{ display:"flex", gap:8, alignItems:"center" }}>
            {["💳 Visa","💳 MC","📱 UPI","🏦 Net Banking","💵 COD"].map(p=>(
              <span key={p} style={{ fontSize:10, color:"#555", background:"#1A1A1A", padding:"4px 8px", borderRadius:6 }}>{p}</span>
            ))}
          </div>
          <div style={{ display:"flex", gap:20 }}>
            {["Privacy Policy","Terms","Cookie Policy"].map(l=>(
              <button key={l} style={{ fontSize:12, color:"#555", border:"none", background:"none", cursor:"pointer" }}>{l}</button>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/HomePage.jsx
// ═══════════════════════════════════════════════════════
function HomePage({ nav, addCart, toggleWish, wishlist }) {
  const featured  = PRODUCTS.filter(p=>p.category==="Women"||p.category==="Men").slice(0,8);
  const trending  = PRODUCTS.filter(p=>p.badge==="Best Seller"||p.badge==="Trending").slice(0,8);
  const newArrs   = PRODUCTS.filter(p=>p.badge==="New").slice(0,4);
  const kidsProds = PRODUCTS.filter(p=>p.category==="Kids").slice(0,4);
  const accProds  = PRODUCTS.filter(p=>p.category==="Accessories").slice(0,4);
  const saleProds = PRODUCTS.filter(p=>p.badge==="Sale").slice(0,8);
  const cats = [
    { name:"Women",      img:"https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=400&h=520&fit=crop", count:"2,400+ styles" },
    { name:"Men",        img:"https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=400&h=520&fit=crop", count:"1,800+ styles" },
    { name:"Kids",       img:"https://images.unsplash.com/photo-1503944583220-79d8926ad5e2?w=400&h=520&fit=crop", count:"900+ styles" },
    { name:"Accessories",img:"https://images.unsplash.com/photo-1492707892479-7bc8d5a4ee93?w=400&h=520&fit=crop", count:"600+ styles" },
  ];

  const Section = ({label,title,children,onViewAll}) => (
    <section style={{ padding:"72px 24px" }}>
      <div style={{ maxWidth:1280, margin:"0 auto" }}>
        <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:36, flexWrap:"wrap", gap:12 }}>
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>{label}</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111", margin:0 }}>{title}</h2>
          </div>
          {onViewAll&&<button onClick={onViewAll}
            style={{ fontSize:13, fontWeight:600, color:"#111", background:"none", border:"none", borderBottom:"1.5px solid #111", cursor:"pointer", paddingBottom:2, display:"flex", alignItems:"center", gap:4 }}>
            View All {Ico.ChevR}
          </button>}
        </div>
        {children}
      </div>
    </section>
  );

  return (
    <div style={{ paddingTop:92 }}>
      {/* ── Hero ── */}
      <section style={{ position:"relative", minHeight:"92vh", display:"flex", alignItems:"center", background:"#0D0D0D", overflow:"hidden" }}>
        <img src="https://images.unsplash.com/photo-1558769132-cb1aea458c5e?w=1400&h=900&fit=crop" alt="hero"
          style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover", opacity:.38 }} onError={imgFallback}/>
        <div style={{ display:"none" }}/>
        <div style={{ position:"absolute", inset:0, background:"linear-gradient(105deg,rgba(13,13,13,.95) 0%,rgba(13,13,13,.55) 55%,transparent 100%)" }}/>
        <div style={{ position:"relative", maxWidth:1280, margin:"0 auto", padding:"0 24px", width:"100%" }}>
          <div style={{ maxWidth:560 }}>
            <p style={{ fontSize:12, fontWeight:700, color:"#C8963E", letterSpacing:2, textTransform:"uppercase", marginBottom:16 }}>Summer Collection 2025</p>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(48px,6vw,80px)", fontWeight:900, color:"#fff", lineHeight:1.05, margin:"0 0 20px" }}>
              Dress Your<br/><em style={{ color:"#C8963E", fontStyle:"normal" }}>Story.</em>
            </h1>
            <p style={{ fontSize:16, color:"rgba(255,255,255,.65)", lineHeight:1.7, marginBottom:36, maxWidth:440 }}>
              Discover premium fashion that speaks your language — curated collections from everyday essentials to statement pieces.
            </p>
            <div style={{ display:"flex", gap:14, flexWrap:"wrap" }}>
              <button onClick={()=>nav("products",{category:"Women"})}
                style={{ background:"#C8963E", color:"#fff", border:"none", padding:"16px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer", transition:"background .2s" }}
                onMouseEnter={e=>e.target.style.background="#b8842e"} onMouseLeave={e=>e.target.style.background="#C8963E"}>
                Shop Women
              </button>
              <button onClick={()=>nav("products",{category:"Men"})}
                style={{ background:"transparent", color:"#fff", border:"2px solid rgba(255,255,255,.5)", padding:"16px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer", transition:"all .2s" }}
                onMouseEnter={e=>{e.target.style.borderColor="#fff";e.target.style.background="rgba(255,255,255,.08)";}} onMouseLeave={e=>{e.target.style.borderColor="rgba(255,255,255,.5)";e.target.style.background="transparent";}}>
                Shop Men
              </button>
            </div>
            <div style={{ display:"flex", gap:36, marginTop:52 }}>
              {[["50K+","Happy Customers"],["5K+","Products"],["4.8★","Avg Rating"]].map(([v,l])=>(
                <div key={l}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#fff" }}>{v}</div>
                  <div style={{ fontSize:12, color:"rgba(255,255,255,.45)", marginTop:2 }}>{l}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ── Categories ── */}
      <section style={{ padding:"72px 24px", background:"#fff" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ textAlign:"center", marginBottom:40 }}>
            <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:8 }}>Browse</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111" }}>Shop by Category</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:16 }} className="cat-grid">
            {cats.map(c=>(
              <button key={c.name} onClick={()=>nav("products",{category:c.name})}
                style={{ position:"relative", aspectRatio:"3/4", borderRadius:20, overflow:"hidden", cursor:"pointer", border:"none", padding:0 }}>
                <img src={c.img} alt={c.name} style={{ width:"100%", height:"100%", objectFit:"cover", transition:"transform .5s" }}
                  onMouseEnter={e=>e.style.transform="scale(1.08)"} onMouseLeave={e=>e.style.transform="scale(1)"} onError={imgFallback}/>
                <div style={{ display:"none" }}/>
                <div style={{ position:"absolute", inset:0, background:"linear-gradient(to top,rgba(0,0,0,.7) 0%,transparent 50%)" }}/>
                <div style={{ position:"absolute", bottom:20, left:20, textAlign:"left" }}>
                  <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:700, color:"#fff", margin:"0 0 4px" }}>{c.name}</h3>
                  <p style={{ fontSize:12, color:"rgba(255,255,255,.65)" }}>{c.count}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* ── Featured Products ── */}
      <section style={{ background:"#F8F8F6", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:36, flexWrap:"wrap", gap:12 }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Handpicked</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111", margin:0 }}>Featured Products</h2>
            </div>
            <button onClick={()=>nav("products",{})} style={{ fontSize:13, fontWeight:600, color:"#111", background:"none", border:"none", borderBottom:"1.5px solid #111", cursor:"pointer", paddingBottom:2, display:"flex", alignItems:"center", gap:4 }}>
              View All {Ico.ChevR}
            </button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {featured.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
        </div>
      </section>

      {/* ── Promo Banner ── */}
      <section style={{ background:"#C8963E", padding:"64px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:32 }}>
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:"rgba(255,255,255,.7)", letterSpacing:1.5, textTransform:"uppercase", marginBottom:10 }}>Limited Time</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,4vw,48px)", fontWeight:900, color:"#fff", margin:0, lineHeight:1.1 }}>Summer Sale<br/>Up to 50% Off</h2>
          </div>
          <div style={{ textAlign:"right" }}>
            <p style={{ fontSize:15, color:"rgba(255,255,255,.8)", marginBottom:24, maxWidth:320, lineHeight:1.6 }}>Don't miss our biggest sale. Fresh styles, unbeatable prices — while stocks last.</p>
            <button onClick={()=>nav("products",{})}
              style={{ background:"#111", color:"#fff", border:"none", padding:"16px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer" }}>
              Shop the Sale →
            </button>
          </div>
        </div>
      </section>

      {/* ── Trending ── */}
      <section style={{ background:"#fff", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ marginBottom:36 }}>
            <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Hot Right Now</p>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111", margin:0 }}>Trending</h2>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {trending.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
        </div>
      </section>

      {/* ── New Arrivals ── */}
      <section style={{ background:"#F8F8F6", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:36, flexWrap:"wrap", gap:12 }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Just In</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111", margin:0 }}>New Arrivals</h2>
            </div>
            <button onClick={()=>nav("products",{category:"New"})} style={{ fontSize:13, fontWeight:600, color:"#111", background:"none", border:"none", borderBottom:"1.5px solid #111", cursor:"pointer", paddingBottom:2, display:"flex", alignItems:"center", gap:4 }}>
              See All {Ico.ChevR}
            </button>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {newArrs.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
        </div>
      </section>

      {/* ── Kids Section ── */}
      <section style={{ background:"#fff", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:36, flexWrap:"wrap", gap:12 }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Little Ones</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#111", margin:0 }}>Kids' Collection</h2>
            </div>
            <button onClick={()=>nav("products",{category:"Kids"})} style={{ fontSize:13, fontWeight:600, color:"#111", background:"none", border:"none", borderBottom:"1.5px solid #111", cursor:"pointer", paddingBottom:2, display:"flex", alignItems:"center", gap:4 }}>
              Shop All Kids {Ico.ChevR}
            </button>
          </div>
          {/* Kids Hero Banner */}
          <div style={{ background:"linear-gradient(135deg,#FEF3C7 0%,#FDE68A 50%,#FCA5A5 100%)", borderRadius:24, padding:"32px 40px", marginBottom:28, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:20 }}>
            <div>
              <p style={{ fontSize:12, fontWeight:700, color:"#92400E", letterSpacing:1, textTransform:"uppercase", marginBottom:8 }}>Kids Summer 2025</p>
              <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", margin:"0 0 10px" }}>Fun Styles for<br/>Little Adventures</h3>
              <p style={{ fontSize:14, color:"#555", marginBottom:20 }}>Soft, durable and built for play — shop sizes 2Y to 12Y</p>
              <button onClick={()=>nav("products",{category:"Kids"})} style={{ background:"#111", color:"#fff", border:"none", padding:"12px 28px", borderRadius:50, fontWeight:700, fontSize:13, cursor:"pointer" }}>Shop Kids</button>
            </div>
            <div style={{ display:"flex", gap:12 }}>
              {["🦕","🌈","🌸","⭐"].map((e,i)=><div key={i} style={{ width:52, height:52, background:"rgba(255,255,255,.6)", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:26 }}>{e}</div>)}
            </div>
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {kidsProds.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
        </div>
      </section>

      {/* ── Accessories Section ── */}
      <section style={{ background:"#0F0F0F", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"flex-end", justifyContent:"space-between", marginBottom:36, flexWrap:"wrap", gap:12 }}>
            <div>
              <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:6 }}>Complete the Look</p>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:36, fontWeight:900, color:"#fff", margin:0 }}>Accessories</h2>
            </div>
            <button onClick={()=>nav("products",{category:"Accessories"})} style={{ fontSize:13, fontWeight:600, color:"#C8963E", background:"none", border:"none", borderBottom:"1.5px solid #C8963E", cursor:"pointer", paddingBottom:2, display:"flex", alignItems:"center", gap:4 }}>
              View All {Ico.ChevR}
            </button>
          </div>
          {/* Accessories highlight strip */}
          <div style={{ display:"flex", gap:16, marginBottom:28, overflowX:"auto", paddingBottom:4 }}>
            {["Bags","Scarves","Jewellery","Eyewear","Hats","Belts"].map(sub=>(
              <button key={sub} onClick={()=>nav("products",{category:"Accessories"})}
                style={{ padding:"9px 20px", borderRadius:50, fontSize:12, fontWeight:600, border:"1.5px solid #333", color:"#aaa", background:"none", cursor:"pointer", whiteSpace:"nowrap", transition:"all .15s" }}
                onMouseEnter={e=>{e.target.style.borderColor="#C8963E";e.target.style.color="#C8963E";}}
                onMouseLeave={e=>{e.target.style.borderColor="#333";e.target.style.color="#aaa";}}>
                {sub}
              </button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {accProds.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
        </div>
      </section>

      {/* ── Sale Section ── */}
      <section style={{ background:"#FFF5F5", padding:"72px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          {/* Sale Header */}
          <div style={{ background:"linear-gradient(135deg,#EF4444 0%,#B91C1C 100%)", borderRadius:24, padding:"36px 48px", marginBottom:36, display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:20 }}>
            <div>
              <div style={{ display:"inline-block", background:"rgba(255,255,255,.15)", color:"#fff", fontSize:11, fontWeight:700, letterSpacing:1.5, padding:"6px 14px", borderRadius:20, marginBottom:12, textTransform:"uppercase" }}>🔥 Limited Time</div>
              <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:"clamp(28px,4vw,46px)", fontWeight:900, color:"#fff", margin:"0 0 10px", lineHeight:1.1 }}>The Big Sale</h2>
              <p style={{ fontSize:15, color:"rgba(255,255,255,.8)", margin:"0 0 20px" }}>Up to 55% off across all categories. While stocks last!</p>
              <div style={{ display:"flex", gap:20 }}>
                {[["55%","Max Discount"],["100+","Sale Items"],["₹499","Min. Order"]].map(([v,l])=>(
                  <div key={l} style={{ textAlign:"center" }}>
                    <div style={{ fontFamily:"'Playfair Display',serif", fontSize:24, fontWeight:900, color:"#fff" }}>{v}</div>
                    <div style={{ fontSize:11, color:"rgba(255,255,255,.6)", marginTop:2 }}>{l}</div>
                  </div>
                ))}
              </div>
            </div>
            <button onClick={()=>nav("products",{})}
              style={{ background:"#fff", color:"#EF4444", border:"none", padding:"16px 36px", borderRadius:50, fontWeight:800, fontSize:15, cursor:"pointer", whiteSpace:"nowrap" }}>
              Shop All Sale →
            </button>
          </div>
          {/* Sale category tabs */}
          <div style={{ display:"flex", gap:10, marginBottom:28, flexWrap:"wrap" }}>
            {[["All Sale",""],["Women",""],[" Men",""],[" Kids",""],[" Accessories",""]].map(([label,cat],i)=>(
              <button key={i} onClick={()=>nav("products",{category:cat.trim()||"All"})}
                style={{ padding:"8px 20px", borderRadius:50, fontSize:12, fontWeight:700, border:"none", cursor:"pointer", background:i===0?"#EF4444":"#fff", color:i===0?"#fff":"#EF4444", boxShadow:"0 2px 10px rgba(239,68,68,.15)", transition:"all .15s" }}>
                {label.trim()}
              </button>
            ))}
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
            {saleProds.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
          </div>
          {/* Countdown urgency banner */}
          <div style={{ marginTop:28, background:"#fff", borderRadius:16, padding:"18px 24px", display:"flex", alignItems:"center", justifyContent:"center", gap:16, boxShadow:"0 2px 12px rgba(239,68,68,.08)" }}>
            <span style={{ fontSize:20 }}>⏰</span>
            <p style={{ fontSize:14, color:"#555", margin:0 }}>Sale prices are <strong style={{ color:"#EF4444" }}>time-limited</strong> — add to cart now to lock in your discount!</p>
            <button onClick={()=>nav("products",{})} style={{ background:"#EF4444", color:"#fff", border:"none", padding:"10px 22px", borderRadius:50, fontWeight:700, fontSize:12, cursor:"pointer", whiteSpace:"nowrap" }}>View All →</button>
          </div>
        </div>
      </section>

      {/* ── Trust badges ── */}
      <section style={{ background:"#111", padding:"56px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto", display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:32, textAlign:"center" }} className="trust-grid">
          {[["🚚","Free Shipping","On orders above ₹999"],["↩️","Easy Returns","30-day hassle-free"],["🔒","Secure Payment","100% safe checkout"],["💎","Premium Quality","Curated luxury at every price"]].map(([ic,t,d])=>(
            <div key={t}>
              <div style={{ fontSize:32, marginBottom:12 }}>{ic}</div>
              <h4 style={{ fontSize:14, fontWeight:700, color:"#fff", marginBottom:6 }}>{t}</h4>
              <p style={{ fontSize:12, color:"#555" }}>{d}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── Newsletter ── */}
      <section style={{ background:"#fff", padding:"80px 24px" }}>
        <div style={{ maxWidth:520, margin:"0 auto", textAlign:"center" }}>
          <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1.5, textTransform:"uppercase", marginBottom:10 }}>Stay in the Loop</p>
          <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:900, color:"#111", marginBottom:12 }}>Get 10% Off<br/>Your First Order</h2>
          <p style={{ fontSize:14, color:"#888", marginBottom:32, lineHeight:1.65 }}>Subscribe for exclusive deals, style tips, and first access to new arrivals. No spam, ever.</p>
          <div style={{ display:"flex", gap:10 }}>
            <input placeholder="Enter your email address"
              style={{ flex:1, background:"#F7F7F5", border:"1.5px solid #eee", borderRadius:50, padding:"14px 22px", fontSize:13, outline:"none", color:"#111" }}/>
            <button style={{ background:"#111", color:"#fff", border:"none", padding:"14px 28px", borderRadius:50, fontWeight:700, fontSize:13, cursor:"pointer", whiteSpace:"nowrap" }}>Subscribe</button>
          </div>
        </div>
      </section>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/ProductsPage.jsx  — Listing + Filters
// ═══════════════════════════════════════════════════════
function ProductsPage({ nav, params, addCart, toggleWish, wishlist }) {
  const [cat, setCat]       = useState(params.category||"All");
  const [srch, setSrch]     = useState(params.search||"");
  const [sort, setSort]     = useState("featured");
  const [maxP, setMaxP]     = useState(15000);
  const [sizes, setSizes]   = useState([]);
  const [minRat, setMinRat] = useState(0);
  const [sidebar, setSB]    = useState(false);

  useEffect(()=>{
    if(params.category) setCat(params.category);
    if(params.search) setSrch(params.search);
  },[params]);

  const allSizes = ["XS","S","M","L","XL","XXL","28","30","32","34","36","38"];
  const toggleSz = s => setSizes(prev=>prev.includes(s)?prev.filter(x=>x!==s):[...prev,s]);

  let list = PRODUCTS.filter(p=>{
    if(cat==="Sale") return p.badge==="Sale";
    if(cat!=="All"&&p.category!==cat) return false;
    if(params.category==="New"&&p.badge!=="New") return false;
    if(srch && !p.name.toLowerCase().includes(srch.toLowerCase()) && !p.brand.toLowerCase().includes(srch.toLowerCase()) && !p.sub.toLowerCase().includes(srch.toLowerCase())) return false;
    if(p.price>maxP) return false;
    if(sizes.length>0&&!sizes.some(s=>p.sizes.includes(s))) return false;
    if(p.rating<minRat) return false;
    return true;
  });
  if(sort==="price-lo") list=[...list].sort((a,b)=>a.price-b.price);
  else if(sort==="price-hi") list=[...list].sort((a,b)=>b.price-a.price);
  else if(sort==="rating") list=[...list].sort((a,b)=>b.rating-a.rating);
  else if(sort==="discount") list=[...list].sort((a,b)=>b.discount-a.discount);

  const Crumb = ({label,active})=><span style={{ fontSize:12, color:active?"#111":"#888", fontWeight:active?600:400 }}>{label}</span>;
  const Sep   = ()=><span style={{ color:"#ccc", margin:"0 6px", fontSize:12 }}>/</span>;

  const SideLabel = ({children})=><p style={{ fontSize:11, fontWeight:700, color:"#111", letterSpacing:.5, textTransform:"uppercase", marginBottom:12 }}>{children}</p>;

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      {/* Header */}
      <div style={{ background:"#fff", borderBottom:"1px solid #F0F0EE", padding:"20px 24px" }}>
        <div style={{ maxWidth:1280, margin:"0 auto" }}>
          <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:10 }}>
            <button onClick={()=>nav("home")} style={{ background:"none", border:"none", cursor:"pointer", padding:0 }}><Crumb label="Home"/></button>
            <Sep/>
            <Crumb label={srch?`"${srch}"`:cat==="All"?"All Products":cat} active/>
          </div>
          <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", flexWrap:"wrap", gap:12 }}>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", margin:0 }}>
              {srch?`Results for "${srch}"`:cat==="All"?"All Products":cat}
              <span style={{ fontSize:14, fontWeight:400, color:"#999", marginLeft:10 }}>({list.length})</span>
            </h1>
            <div style={{ display:"flex", gap:10, alignItems:"center" }}>
              <button onClick={()=>setSB(!sidebar)}
                style={{ display:"flex", alignItems:"center", gap:6, background:"#111", color:"#fff", border:"none", padding:"9px 16px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer" }}>
                {Ico.Filter} Filters
              </button>
              <select value={sort} onChange={e=>setSort(e.target.value)}
                style={{ border:"1.5px solid #E5E5E3", background:"#fff", borderRadius:10, padding:"9px 14px", fontSize:13, color:"#111", outline:"none", cursor:"pointer" }}>
                <option value="featured">Featured</option>
                <option value="price-lo">Price: Low → High</option>
                <option value="price-hi">Price: High → Low</option>
                <option value="rating">Best Rating</option>
                <option value="discount">Biggest Discount</option>
              </select>
            </div>
          </div>
          {/* Category pills */}
          <div style={{ display:"flex", gap:8, marginTop:14, overflowX:"auto", paddingBottom:4 }}>
            {["All","Women","Men","Kids","Accessories","Sale"].map(c=>(
              <button key={c} onClick={()=>{setCat(c);setSrch("");}}
                style={{ padding:"7px 18px", borderRadius:50, fontSize:12, fontWeight:600, border:"none", cursor:"pointer", whiteSpace:"nowrap", background:cat===c?"#111":"#F0F0EE", color:cat===c?"#fff":"#555", transition:"all .15s" }}>
                {c}
              </button>
            ))}
          </div>
        </div>
      </div>

      <div style={{ maxWidth:1280, margin:"0 auto", padding:"28px 24px", display:"flex", gap:28, alignItems:"flex-start" }}>
        {/* Sidebar */}
        {sidebar&&(
          <aside style={{ width:240, flexShrink:0, background:"#fff", borderRadius:20, padding:24, position:"sticky", top:96 }}>
            <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:20 }}>
              <h3 style={{ fontSize:15, fontWeight:700, color:"#111", margin:0 }}>Filters</h3>
              <button onClick={()=>{setCat("All");setSizes([]);setMaxP(15000);setMinRat(0);setSrch("");}}
                style={{ fontSize:11, color:"#C8963E", fontWeight:600, border:"none", background:"none", cursor:"pointer" }}>Clear All</button>
            </div>
            {/* Price */}
            <div style={{ marginBottom:24, paddingBottom:24, borderBottom:"1px solid #F0F0EE" }}>
              <SideLabel>Price Range</SideLabel>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#666", marginBottom:10 }}>
                <span>₹0</span><span style={{ fontWeight:600, color:"#111" }}>₹{maxP.toLocaleString("en-IN")}</span>
              </div>
              <input type="range" min={500} max={15000} step={500} value={maxP} onChange={e=>setMaxP(+e.target.value)}
                style={{ width:"100%", accentColor:"#C8963E" }}/>
            </div>
            {/* Sizes */}
            <div style={{ marginBottom:24, paddingBottom:24, borderBottom:"1px solid #F0F0EE" }}>
              <SideLabel>Size</SideLabel>
              <div style={{ display:"flex", flexWrap:"wrap", gap:7 }}>
                {allSizes.map(s=>(
                  <button key={s} onClick={()=>toggleSz(s)}
                    style={{ padding:"5px 11px", borderRadius:8, fontSize:11, fontWeight:600, border:`1.5px solid ${sizes.includes(s)?"#111":"#E0E0E0"}`, background:sizes.includes(s)?"#111":"#fff", color:sizes.includes(s)?"#fff":"#555", cursor:"pointer", transition:"all .15s" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>
            {/* Rating */}
            <div>
              <SideLabel>Min Rating</SideLabel>
              <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
                {[4,3,2,0].map(r=>(
                  <label key={r} style={{ display:"flex", alignItems:"center", gap:8, cursor:"pointer", fontSize:13 }}>
                    <input type="radio" name="rating" checked={minRat===r} onChange={()=>setMinRat(r)} style={{ accentColor:"#C8963E" }}/>
                    <span style={{ color:"#444" }}>{r===0?"All Ratings":`${r}★ & above`}</span>
                  </label>
                ))}
              </div>
            </div>
          </aside>
        )}

        {/* Grid */}
        <div style={{ flex:1 }}>
          {list.length===0?(
            <div style={{ textAlign:"center", paddingTop:80 }}>
              <div style={{ fontSize:64, marginBottom:16 }}>🔍</div>
              <h3 style={{ fontSize:20, fontWeight:700, color:"#111", marginBottom:8 }}>No products found</h3>
              <p style={{ color:"#888", marginBottom:24 }}>Try adjusting your filters or search term</p>
              <button onClick={()=>{setCat("All");setSizes([]);setMaxP(15000);setMinRat(0);setSrch("");}}
                style={{ background:"#111", color:"#fff", border:"none", padding:"12px 28px", borderRadius:50, fontWeight:600, cursor:"pointer" }}>
                Clear Filters
              </button>
            </div>
          ):(
            <div style={{ display:"grid", gridTemplateColumns:`repeat(${sidebar?3:4},1fr)`, gap:18 }} className="prod-grid">
              {list.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={wishlist.some(w=>w.id===p.id)}/>)}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/ProductDetailPage.jsx
// ═══════════════════════════════════════════════════════
function ProductDetailPage({ p, nav, addCart, toggleWish, wishlist, showToast }) {
  const [selSize, setSelSize]   = useState("");
  const [selColor, setSelColor] = useState(0);
  const [qty, setQty]           = useState(1);
  const [tab, setTab]           = useState("description");
  const [imgIdx, setImgIdx]     = useState(0);
  const wishlisted = wishlist.some(w=>w.id===p.id);
  const imgs = [p.img, p.img]; // duplicate for gallery demo

  const handleAdd = () => {
    if(!selSize){ showToast("Please select a size"); return; }
    addCart({...p, selectedSize:selSize, selectedColor:p.colorNames[selColor], qty});
  };
  const handleBuyNow = () => {
    if(!selSize){ showToast("Please select a size"); return; }
    addCart({...p, selectedSize:selSize, selectedColor:p.colorNames[selColor], qty});
    nav("checkout");
  };
  const related = PRODUCTS.filter(x=>x.category===p.category&&x.id!==p.id).slice(0,4);
  const badgeC = p.badge==="Sale"?"#EF4444":p.badge==="New"?"#10B981":"#C8963E";

  const reviews = [
    { name:"Priya S.", rating:5, comment:"Absolutely love this! Quality exceeded expectations. The fabric is so soft and the fit is perfect. Will definitely buy again!", date:"2 weeks ago" },
    { name:"Rahul K.", rating:4, comment:"Great product and fast delivery. Sizing runs slightly large so I'd suggest ordering a size down. Overall very happy with the purchase.", date:"1 month ago" },
    { name:"Ananya M.", rating:5, comment:"Bought as a gift and the recipient loved it. Packaging was beautiful too. Excellent quality for the price.", date:"3 weeks ago" },
  ];

  return (
    <div style={{ paddingTop:92, background:"#fff", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"24px 24px 60px" }}>
        {/* Breadcrumb */}
        <div style={{ display:"flex", alignItems:"center", gap:6, marginBottom:28 }}>
          {[["home","Home"],["products:"+p.category,p.category],["",p.name]].map(([pg,label],i)=>(
            <span key={i} style={{ display:"flex", alignItems:"center", gap:6 }}>
              {i>0&&<span style={{ color:"#ccc",fontSize:12 }}>/</span>}
              {pg?(
                <button onClick={()=>pg==="home"?nav("home"):nav("products",{category:p.category})}
                  style={{ fontSize:12, color:"#888", border:"none", background:"none", cursor:"pointer", padding:0 }}>{label}</button>
              ):(
                <span style={{ fontSize:12, color:"#111", fontWeight:500 }}>{label.length>40?label.slice(0,40)+"…":label}</span>
              )}
            </span>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:56 }} className="detail-grid">
          {/* Gallery */}
          <div style={{ display:"flex", gap:12 }}>
            <div style={{ display:"flex", flexDirection:"column", gap:10 }}>
              {imgs.map((im,i)=>(
                <button key={i} onClick={()=>setImgIdx(i)}
                  style={{ width:64, height:80, borderRadius:12, overflow:"hidden", border:`2px solid ${imgIdx===i?"#111":"#E5E5E3"}`, padding:0, cursor:"pointer" }}>
                  <img src={im} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
                  <div style={{ display:"none", background:"#eee", width:"100%", height:"100%" }}/>
                </button>
              ))}
            </div>
            <div style={{ flex:1, position:"relative", borderRadius:24, overflow:"hidden", background:"#F3F3F1", aspectRatio:"3/4" }}>
              <img src={imgs[imgIdx]} alt={p.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
              <div style={{ display:"none" }}/>
              {p.badge&&<span style={{ position:"absolute", top:16, left:16, background:badgeC, color:"#fff", fontSize:11, fontWeight:700, padding:"5px 12px", borderRadius:20 }}>{p.badge}</span>}
              <button onClick={()=>toggleWish(p)}
                style={{ position:"absolute", top:16, right:16, background:wishlisted?"#FEE2E2":"rgba(255,255,255,.9)", border:"none", borderRadius:"50%", width:42, height:42, display:"flex", alignItems:"center", justifyContent:"center", cursor:"pointer", color:wishlisted?"#EF4444":"#888" }}>
                {Ico.Heart(wishlisted)}
              </button>
            </div>
          </div>

          {/* Details */}
          <div>
            <p style={{ fontSize:11, fontWeight:700, color:"#C8963E", letterSpacing:1, textTransform:"uppercase", marginBottom:6 }}>{p.brand}</p>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:"#111", lineHeight:1.15, marginBottom:14 }}>{p.name}</h1>
            <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:16 }}>
              <StarRating rating={p.rating} lg/>
              <span style={{ fontSize:13, color:"#888" }}>{p.rating} ({p.reviews} reviews)</span>
            </div>
            <div style={{ display:"flex", alignItems:"baseline", gap:12, marginBottom:24, paddingBottom:24, borderBottom:"1px solid #F0F0EE" }}>
              <span style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:900, color:"#111" }}>{fmt(p.price)}</span>
              <span style={{ fontSize:16, color:"#bbb", textDecoration:"line-through" }}>{fmt(p.original)}</span>
              <span style={{ background:"#FEE2E2", color:"#EF4444", fontSize:12, fontWeight:700, padding:"4px 10px", borderRadius:8 }}>{p.discount}% OFF</span>
            </div>

            {/* Color */}
            <div style={{ marginBottom:22 }}>
              <p style={{ fontSize:13, fontWeight:600, color:"#333", marginBottom:10 }}>Colour: <span style={{ fontWeight:400, color:"#666" }}>{p.colorNames[selColor]}</span></p>
              <div style={{ display:"flex", gap:10 }}>
                {p.colors.map((c,i)=>(
                  <button key={i} onClick={()=>setSelColor(i)}
                    style={{ width:30, height:30, borderRadius:"50%", background:c, border:`2.5px solid ${selColor===i?"#111":"#ddd"}`, cursor:"pointer", transform:selColor===i?"scale(1.15)":"scale(1)", transition:"all .15s", outline:c==="#FFFFFF"?"1px solid #ddd":"none" }}/>
                ))}
              </div>
            </div>

            {/* Size */}
            <div style={{ marginBottom:22 }}>
              <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
                <p style={{ fontSize:13, fontWeight:600, color:"#333", margin:0 }}>Size: <span style={{ fontWeight:400, color:selSize?"#111":"#aaa" }}>{selSize||"Select a size"}</span></p>
                <button style={{ fontSize:11, color:"#C8963E", fontWeight:600, border:"none", background:"none", cursor:"pointer", textDecoration:"underline" }}>Size Guide</button>
              </div>
              <div style={{ display:"flex", gap:8, flexWrap:"wrap" }}>
                {p.sizes.map(s=>(
                  <button key={s} onClick={()=>setSelSize(s)}
                    style={{ padding:"9px 18px", borderRadius:10, fontSize:13, fontWeight:600, border:`1.5px solid ${selSize===s?"#111":"#E0E0E0"}`, background:selSize===s?"#111":"#fff", color:selSize===s?"#fff":"#555", cursor:"pointer", transition:"all .15s" }}>
                    {s}
                  </button>
                ))}
              </div>
            </div>

            {/* Qty */}
            <div style={{ marginBottom:28 }}>
              <p style={{ fontSize:13, fontWeight:600, color:"#333", marginBottom:10 }}>Quantity</p>
              <div style={{ display:"flex", alignItems:"center", gap:16 }}>
                <div style={{ display:"flex", alignItems:"center", border:"1.5px solid #E0E0E0", borderRadius:12, overflow:"hidden" }}>
                  <button onClick={()=>setQty(q=>Math.max(1,q-1))} style={{ padding:"10px 16px", background:"none", border:"none", cursor:"pointer", display:"flex", color:"#555" }}>{Ico.Minus}</button>
                  <span style={{ padding:"10px 20px", fontWeight:700, color:"#111", fontSize:15, borderLeft:"1.5px solid #E0E0E0", borderRight:"1.5px solid #E0E0E0" }}>{qty}</span>
                  <button onClick={()=>setQty(q=>q+1)} style={{ padding:"10px 16px", background:"none", border:"none", cursor:"pointer", display:"flex", color:"#555" }}>{Ico.Plus}</button>
                </div>
                <span style={{ fontSize:12, color:"#10B981", fontWeight:600 }}>✓ In Stock</span>
              </div>
            </div>

            {/* CTAs */}
            <div style={{ display:"flex", gap:12, marginBottom:24 }}>
              <button onClick={handleAdd}
                style={{ flex:1, background:"#111", color:"#fff", border:"none", padding:"16px", borderRadius:16, fontWeight:700, fontSize:14, cursor:"pointer", transition:"background .2s" }}
                onMouseEnter={e=>e.target.style.background="#333"} onMouseLeave={e=>e.target.style.background="#111"}>
                Add to Cart
              </button>
              <button onClick={handleBuyNow}
                style={{ flex:1, background:"#C8963E", color:"#fff", border:"none", padding:"16px", borderRadius:16, fontWeight:700, fontSize:14, cursor:"pointer", transition:"background .2s" }}
                onMouseEnter={e=>e.target.style.background="#b8842e"} onMouseLeave={e=>e.target.style.background="#C8963E"}>
                Buy Now
              </button>
            </div>

            {/* Delivery info */}
            <div style={{ background:"#F8F8F6", borderRadius:16, padding:18 }}>
              {[["🚚","Free delivery","on orders above ₹999"],["↩️","Easy 30-day returns","no questions asked"],["📦","Estimated delivery",delDate()]].map(([ic,bold,rest])=>(
                <div key={bold} style={{ display:"flex", alignItems:"center", gap:12, marginBottom:12, lastOfType:{marginBottom:0} }}>
                  <span style={{ fontSize:18 }}>{ic}</span>
                  <p style={{ fontSize:13, color:"#555", margin:0 }}><strong style={{ color:"#111" }}>{bold}</strong> {rest}</p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Tabs */}
        <div style={{ marginTop:56 }}>
          <div style={{ display:"flex", borderBottom:"1px solid #F0F0EE", marginBottom:36 }}>
            {["description","reviews","size-guide"].map(t=>(
              <button key={t} onClick={()=>setTab(t)}
                style={{ padding:"12px 24px", fontSize:13, fontWeight:600, textTransform:"capitalize", border:"none", background:"none", cursor:"pointer", borderBottom:`2.5px solid ${tab===t?"#111":"transparent"}`, color:tab===t?"#111":"#999", transition:"all .15s", marginBottom:-1 }}>
                {t.replace("-"," ")}
              </button>
            ))}
          </div>

          {tab==="description"&&(
            <div style={{ maxWidth:680 }}>
              <p style={{ fontSize:15, color:"#555", lineHeight:1.8, marginBottom:20 }}>{p.desc}</p>
              <ul style={{ listStyle:"none", padding:0, margin:0, display:"grid", gridTemplateColumns:"1fr 1fr", gap:"10px 24px" }}>
                {["Premium quality fabric","Machine washable","Regular fit","Imported materials","OEKO-TEX certified","Sustainable sourcing"].map(f=>(
                  <li key={f} style={{ display:"flex", alignItems:"center", gap:8, fontSize:13, color:"#555" }}>
                    <span style={{ width:6, height:6, borderRadius:"50%", background:"#C8963E", flexShrink:0 }}/>
                    {f}
                  </li>
                ))}
              </ul>
            </div>
          )}

          {tab==="reviews"&&(
            <div style={{ maxWidth:700 }}>
              <div style={{ display:"flex", gap:28, alignItems:"center", background:"#F8F8F6", borderRadius:20, padding:24, marginBottom:28 }}>
                <div style={{ textAlign:"center" }}>
                  <div style={{ fontFamily:"'Playfair Display',serif", fontSize:52, fontWeight:900, color:"#111", lineHeight:1 }}>{p.rating}</div>
                  <StarRating rating={p.rating} lg/>
                  <p style={{ fontSize:12, color:"#888", marginTop:4 }}>{p.reviews} reviews</p>
                </div>
                <div style={{ flex:1 }}>
                  {[5,4,3,2,1].map(r=>(
                    <div key={r} style={{ display:"flex", alignItems:"center", gap:10, marginBottom:7 }}>
                      <span style={{ fontSize:11, color:"#666", width:16 }}>{r}★</span>
                      <div style={{ flex:1, background:"#E5E5E3", borderRadius:4, height:7 }}>
                        <div style={{ width:`${r===5?60:r===4?25:r===3?10:r===2?3:2}%`, background:"#C8963E", borderRadius:4, height:"100%", transition:"width .8s" }}/>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              {reviews.map((rv,i)=>(
                <div key={i} style={{ borderBottom:"1px solid #F0F0EE", paddingBottom:22, marginBottom:22 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:8 }}>
                    <div style={{ display:"flex", alignItems:"center", gap:12 }}>
                      <div style={{ width:38, height:38, borderRadius:"50%", background:"#FEF3C7", display:"flex", alignItems:"center", justifyContent:"center", fontSize:15, fontWeight:700, color:"#92400E" }}>{rv.name[0]}</div>
                      <div>
                        <p style={{ fontSize:13, fontWeight:700, color:"#111", margin:"0 0 3px" }}>{rv.name}</p>
                        <StarRating rating={rv.rating}/>
                      </div>
                    </div>
                    <span style={{ fontSize:11, color:"#aaa" }}>{rv.date}</span>
                  </div>
                  <p style={{ fontSize:14, color:"#555", lineHeight:1.7, margin:0 }}>{rv.comment}</p>
                </div>
              ))}
            </div>
          )}

          {tab==="size-guide"&&(
            <div style={{ maxWidth:580, overflowX:"auto" }}>
              <table style={{ width:"100%", borderCollapse:"collapse", fontSize:13 }}>
                <thead>
                  <tr style={{ background:"#F0F0EE" }}>
                    {["Size","Chest (in)","Waist (in)","Hip (in)","Length (in)"].map(h=>(
                      <th key={h} style={{ padding:"12px 16px", textAlign:"left", fontWeight:700, color:"#111", border:"1px solid #E5E5E3" }}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {[["XS","32–33","25–26","34–35","38"],["S","34–35","27–28","36–37","39"],["M","36–37","29–30","38–39","40"],["L","38–39","31–32","40–41","41"],["XL","40–41","33–34","42–43","42"],["XXL","42–43","35–36","44–45","43"]].map((row,i)=>(
                    <tr key={row[0]} style={{ background:i%2?"#FAFAF8":"#fff" }}>
                      {row.map((c,j)=><td key={j} style={{ padding:"11px 16px", color:j===0?"#111":"#555", fontWeight:j===0?700:400, border:"1px solid #F0F0EE" }}>{c}</td>)}
                    </tr>
                  ))}
                </tbody>
              </table>
              <p style={{ fontSize:12, color:"#888", marginTop:14 }}>Measurements are approximate. For the best fit, we recommend measuring yourself and comparing with the chart above.</p>
            </div>
          )}
        </div>

        {/* Related */}
        {related.length>0&&(
          <div style={{ marginTop:64 }}>
            <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", marginBottom:28 }}>You May Also Like</h2>
            <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
              {related.map(pr=><ProductCard key={pr.id} p={pr} onAdd={()=>addCart(pr)} onWish={()=>toggleWish(pr)} onClick={()=>nav("product",{product:pr})} wishlisted={wishlist.some(w=>w.id===pr.id)}/>)}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/CartPage.jsx
// ═══════════════════════════════════════════════════════
function CartPage({ cart, nav, updateQty, removeItem, user }) {
  const [coupon, setCoupon]   = useState("");
  const [applied, setApplied] = useState(false);
  const sub      = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const disc     = applied?Math.round(sub*.1):0;
  const ship     = sub>=999?0:99;
  const total    = sub-disc+ship;
  const savings  = cart.reduce((s,i)=>(s+(i.original-i.price)*i.qty),0)+disc;

  if(cart.length===0) return (
    <div style={{ paddingTop:92, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:72, marginBottom:20 }}>🛍️</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", marginBottom:10 }}>Your cart is empty</h2>
        <p style={{ color:"#888", marginBottom:28 }}>Looks like you haven't added anything yet.</p>
        <button onClick={()=>nav("products",{})} style={{ background:"#111", color:"#fff", border:"none", padding:"14px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer" }}>Start Shopping</button>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:1100, margin:"0 auto", padding:"32px 24px" }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:32, fontWeight:900, color:"#111", marginBottom:28 }}>
          Shopping Cart <span style={{ fontSize:16, fontWeight:400, color:"#999" }}>({cart.reduce((s,i)=>s+i.qty,0)} items)</span>
        </h1>
        <div style={{ display:"grid", gridTemplateColumns:"1fr 340px", gap:24, alignItems:"start" }} className="cart-grid">
          {/* Items */}
          <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
            {cart.map((item,idx)=>(
              <div key={idx} style={{ background:"#fff", borderRadius:20, padding:20, display:"flex", gap:18, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <div style={{ width:90, height:110, borderRadius:14, overflow:"hidden", background:"#F3F3F1", flexShrink:0, cursor:"pointer" }} onClick={()=>nav("product",{product:item})}>
                  <img src={item.img} alt={item.name} style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
                  <div style={{ display:"none" }}/>
                </div>
                <div style={{ flex:1 }}>
                  <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start" }}>
                    <div>
                      <p style={{ fontSize:10, color:"#C8963E", fontWeight:700, letterSpacing:.5, margin:"0 0 4px" }}>{item.brand}</p>
                      <h3 style={{ fontSize:14, fontWeight:600, color:"#111", marginBottom:5 }}>{item.name}</h3>
                      <div style={{ display:"flex", gap:12, fontSize:11, color:"#999", marginBottom:14 }}>
                        {item.selectedSize&&<span>Size: <strong style={{ color:"#555" }}>{item.selectedSize}</strong></span>}
                        {item.selectedColor&&<span>Color: <strong style={{ color:"#555" }}>{item.selectedColor}</strong></span>}
                      </div>
                    </div>
                    <button onClick={()=>removeItem(idx)} style={{ background:"none", border:"none", color:"#ccc", cursor:"pointer", padding:4, display:"flex" }}
                      onMouseEnter={e=>e.currentTarget.style.color="#EF4444"} onMouseLeave={e=>e.currentTarget.style.color="#ccc"}>
                      {Ico.X}
                    </button>
                  </div>
                  <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between" }}>
                    <div style={{ display:"flex", alignItems:"center", border:"1.5px solid #E5E5E3", borderRadius:10, overflow:"hidden" }}>
                      <button onClick={()=>updateQty(idx,item.qty-1)} style={{ padding:"7px 13px", background:"none", border:"none", cursor:"pointer", display:"flex", color:"#555" }}>{Ico.Minus}</button>
                      <span style={{ padding:"7px 16px", fontWeight:700, color:"#111", fontSize:14, borderLeft:"1.5px solid #E5E5E3", borderRight:"1.5px solid #E5E5E3" }}>{item.qty}</span>
                      <button onClick={()=>updateQty(idx,item.qty+1)} style={{ padding:"7px 13px", background:"none", border:"none", cursor:"pointer", display:"flex", color:"#555" }}>{Ico.Plus}</button>
                    </div>
                    <div style={{ textAlign:"right" }}>
                      <div style={{ fontWeight:700, color:"#111", fontSize:16 }}>{fmt(item.price*item.qty)}</div>
                      {item.qty>1&&<div style={{ fontSize:11, color:"#aaa" }}>{fmt(item.price)} each</div>}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Summary */}
          <div style={{ background:"#fff", borderRadius:20, padding:24, boxShadow:"0 2px 10px rgba(0,0,0,.05)", position:"sticky", top:96 }}>
            <h3 style={{ fontSize:16, fontWeight:700, color:"#111", marginBottom:20 }}>Order Summary</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:12, marginBottom:20 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666" }}>
                <span>Subtotal ({cart.reduce((s,i)=>s+i.qty,0)} items)</span><span>{fmt(sub)}</span>
              </div>
              {disc>0&&<div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#10B981", fontWeight:600 }}>
                <span>Coupon Discount</span><span>− {fmt(disc)}</span>
              </div>}
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666" }}>
                <span>Shipping</span>
                <span style={{ color:ship===0?"#10B981":"#666", fontWeight:ship===0?600:400 }}>{ship===0?"FREE":fmt(ship)}</span>
              </div>
              <div style={{ borderTop:"1px solid #F0F0EE", paddingTop:12, display:"flex", justifyContent:"space-between", fontWeight:700, color:"#111", fontSize:17 }}>
                <span>Total</span><span>{fmt(total)}</span>
              </div>
            </div>
            {savings>0&&<div style={{ background:"#F0FDF4", borderRadius:12, padding:"10px 14px", marginBottom:16, textAlign:"center" }}>
              <p style={{ fontSize:12, color:"#059669", fontWeight:600, margin:0 }}>🎉 You're saving {fmt(savings)} on this order!</p>
            </div>}
            {/* Coupon */}
            <div style={{ marginBottom:18 }}>
              <div style={{ display:"flex", gap:8 }}>
                <input value={coupon} onChange={e=>setCoupon(e.target.value)} placeholder="Coupon code" disabled={applied}
                  style={{ flex:1, border:"1.5px solid #E5E5E3", borderRadius:10, padding:"10px 14px", fontSize:13, outline:"none", color:"#111", background:applied?"#F8F8F8":"#fff" }}/>
                <button onClick={()=>{ if(coupon.toUpperCase()==="VELOUR10") setApplied(true); }}
                  disabled={applied} style={{ background:applied?"#E5E5E3":"#111", color:applied?"#999":"#fff", border:"none", padding:"10px 16px", borderRadius:10, fontWeight:600, fontSize:12, cursor:applied?"default":"pointer" }}>
                  Apply
                </button>
              </div>
              {applied?<p style={{ fontSize:11, color:"#10B981", fontWeight:600, marginTop:7 }}>✓ VELOUR10 applied — 10% off!</p>
               :<p style={{ fontSize:11, color:"#aaa", marginTop:7 }}>Try: <strong>VELOUR10</strong></p>}
            </div>
            <button onClick={()=>user?nav("checkout"):nav("login")}
              style={{ width:"100%", background:"#C8963E", color:"#fff", border:"none", padding:"16px", borderRadius:14, fontWeight:700, fontSize:15, cursor:"pointer", marginBottom:10 }}>
              {user?"Proceed to Checkout →":"Login to Checkout"}
            </button>
            <button onClick={()=>nav("products",{})}
              style={{ width:"100%", background:"none", color:"#555", border:"1.5px solid #E5E5E3", padding:"12px", borderRadius:14, fontWeight:600, fontSize:13, cursor:"pointer" }}>
              Continue Shopping
            </button>
            <p style={{ textAlign:"center", fontSize:11, color:"#ccc", marginTop:14 }}>🔒 SSL Encrypted & Secure Checkout</p>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/CheckoutPage.jsx  — Multi-step checkout
// ═══════════════════════════════════════════════════════
function CheckoutPage({ cart, nav, placeOrder, user }) {
  const [step, setStep]  = useState(1);
  const [addr, setAddr]  = useState({ name:user?.name||"", email:user?.email||"", phone:"", line1:"", city:"", state:"", pin:"" });
  const [pay,  setPay]   = useState({ method:"card", cardNo:"", expiry:"", cvv:"", upi:"" });
  const sub   = cart.reduce((s,i)=>s+i.price*i.qty,0);
  const ship  = sub>=999?0:99;
  const total = sub+ship;
  const savings = cart.reduce((s,i)=>s+(i.original-i.price)*i.qty,0);

  const doPlace = () => {
    const order = { id:ordId(), items:[...cart], total, address:addr, date:new Date().toLocaleDateString("en-IN"), delivery:delDate(), status:"Confirmed" };
    placeOrder(order);
    nav("order-confirmation",{order});
  };

  const steps = ["Delivery Address","Payment","Review & Place Order"];
  const payOptions = [{ id:"card", label:"Credit / Debit Card"},{ id:"upi", label:"UPI Payment"},{ id:"netbanking", label:"Net Banking",  },{ id:"cod", label:"Cash on Delivery"}];

  const Field = ({label,val,set,type="text",placeholder}) => (
    <div>
      <label style={{ fontSize:11, fontWeight:700, color:"#555", display:"block", marginBottom:6, letterSpacing:.3 }}>{label}</label>
      <input type={type} value={val} onChange={e=>set(e.target.value)} placeholder={placeholder}
        style={{ width:"100%", border:"1.5px solid #E5E5E3", borderRadius:12, padding:"12px 16px", fontSize:14, color:"#111", outline:"none", boxSizing:"border-box", transition:"border-color .2s" }}
        onFocus={e=>e.target.style.borderColor="#C8963E"} onBlur={e=>e.target.style.borderColor="#E5E5E3"}/>
    </div>
  );

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:1040, margin:"0 auto", padding:"32px 24px" }}>
        <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:900, color:"#111", marginBottom:28 }}>Checkout</h1>

        {/* Steps */}
        <div style={{ display:"flex", alignItems:"center", marginBottom:36, gap:0 }}>
          {steps.map((s,i)=>(
            <div key={i} style={{ display:"flex", alignItems:"center" }}>
              <div style={{ display:"flex", alignItems:"center", gap:10 }}>
                <div style={{ width:32, height:32, borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", fontSize:13, fontWeight:700,
                  background:step>i+1?"#10B981":step===i+1?"#111":"#E5E5E3",
                  color:step>i+1||step===i+1?"#fff":"#999" }}>
                  {step>i+1?"✓":i+1}
                </div>
                <span style={{ fontSize:13, fontWeight:600, color:step===i+1?"#111":"#aaa" }} className="hide-mobile">{s}</span>
              </div>
              {i<2&&<div style={{ width:40, height:2, margin:"0 12px", background:step>i+1?"#10B981":"#E5E5E3", transition:"background .3s" }}/>}
            </div>
          ))}
        </div>

        <div style={{ display:"grid", gridTemplateColumns:"1fr 320px", gap:24, alignItems:"start" }} className="checkout-grid">
          {/* Main */}
          <div>
            {/* Step 1 */}
            {step===1&&(
              <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <h2 style={{ fontSize:18, fontWeight:700, color:"#111", marginBottom:22 }}>Delivery Address</h2>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
                  <Field label="Full Name"     val={addr.name}  set={v=>setAddr(a=>({...a,name:v}))}  placeholder="Your full name"/>
                  <Field label="Phone Number"  val={addr.phone} set={v=>setAddr(a=>({...a,phone:v}))} placeholder="+91 98765 43210"/>
                  <div style={{ gridColumn:"span 2" }}>
                    <Field label="Email Address" val={addr.email} set={v=>setAddr(a=>({...a,email:v}))} type="email" placeholder="you@example.com"/>
                  </div>
                  <div style={{ gridColumn:"span 2" }}>
                    <Field label="Address" val={addr.line1} set={v=>setAddr(a=>({...a,line1:v}))} placeholder="House no., Street, Area"/>
                  </div>
                  <Field label="City"     val={addr.city}  set={v=>setAddr(a=>({...a,city:v}))}  placeholder="City"/>
                  <Field label="State"    val={addr.state} set={v=>setAddr(a=>({...a,state:v}))} placeholder="State"/>
                  <Field label="PIN Code" val={addr.pin}   set={v=>setAddr(a=>({...a,pin:v}))}   placeholder="110001"/>
                </div>
                <button onClick={()=>setStep(2)}
                  style={{ marginTop:24, width:"100%", background:"#111", color:"#fff", border:"none", padding:"15px", borderRadius:14, fontWeight:700, fontSize:14, cursor:"pointer" }}>
                  Continue to Payment →
                </button>
              </div>
            )}

            {/* Step 2 */}
            {step===2&&(
              <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <h2 style={{ fontSize:18, fontWeight:700, color:"#111", marginBottom:22 }}>Payment Method</h2>
                <div style={{ display:"flex", flexDirection:"column", gap:10, marginBottom:22 }}>
                  {payOptions.map(m=>(
                    <label key={m.id} style={{ display:"flex", alignItems:"center", gap:16, padding:16, borderRadius:14, border:`2px solid ${pay.method===m.id?"#111":"#F0F0EE"}`, background:pay.method===m.id?"#FAFAF8":"#fff", cursor:"pointer", transition:"all .15s" }}>
                      <input type="radio" name="pm" checked={pay.method===m.id} onChange={()=>setPay(p=>({...p,method:m.id}))} style={{ accentColor:"#111" }}/>
                      <span style={{ fontSize:20 }}>{m.icon}</span>
                      <span style={{ fontSize:14, fontWeight:600, color:"#333" }}>{m.label}</span>
                    </label>
                  ))}
                </div>
                {pay.method==="card"&&(
                  <div style={{ background:"#F8F8F6", borderRadius:14, padding:18, marginBottom:20 }}>
                    <div style={{ marginBottom:14 }}>
                      <Field label="Card Number" val={pay.cardNo} set={v=>setPay(p=>({...p,cardNo:v}))} placeholder="1234 5678 9012 3456"/>
                    </div>
                    <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:14 }}>
                      <Field label="Expiry (MM/YY)" val={pay.expiry} set={v=>setPay(p=>({...p,expiry:v}))} placeholder="MM/YY"/>
                      <Field label="CVV" val={pay.cvv} set={v=>setPay(p=>({...p,cvv:v}))} type="password" placeholder="•••"/>
                    </div>
                  </div>
                )}
                {pay.method==="upi"&&(
                  <div style={{ background:"#F8F8F6", borderRadius:14, padding:18, marginBottom:20 }}>
                    <Field label="UPI ID" val={pay.upi} set={v=>setPay(p=>({...p,upi:v}))} placeholder="name@upi"/>
                  </div>
                )}
                <div style={{ display:"flex", gap:12 }}>
                  <button onClick={()=>setStep(1)} style={{ flex:1, background:"none", color:"#555", border:"1.5px solid #E5E5E3", padding:"14px", borderRadius:14, fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                  <button onClick={()=>setStep(3)} style={{ flex:2, background:"#111", color:"#fff", border:"none", padding:"14px", borderRadius:14, fontWeight:700, fontSize:14, cursor:"pointer" }}>Review Order →</button>
                </div>
              </div>
            )}

            {/* Step 3 */}
            {step===3&&(
              <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <h2 style={{ fontSize:18, fontWeight:700, color:"#111", marginBottom:22 }}>Review Your Order</h2>
                <div style={{ background:"#F8F8F6", borderRadius:14, padding:16, marginBottom:16 }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"#888", letterSpacing:.5, textTransform:"uppercase", marginBottom:8 }}>Delivery Address</p>
                  <p style={{ fontSize:14, color:"#111", fontWeight:600 }}>{addr.name} · {addr.phone}</p>
                  <p style={{ fontSize:13, color:"#666" }}>{addr.line1}, {addr.city}, {addr.state} — {addr.pin}</p>
                </div>
                <div style={{ background:"#F8F8F6", borderRadius:14, padding:16, marginBottom:20 }}>
                  <p style={{ fontSize:11, fontWeight:700, color:"#888", letterSpacing:.5, textTransform:"uppercase", marginBottom:8 }}>Payment</p>
                  <p style={{ fontSize:14, color:"#111", fontWeight:600 }}>{payOptions.find(x=>x.id===pay.method)?.icon} {payOptions.find(x=>x.id===pay.method)?.label}</p>
                </div>
                <div style={{ display:"flex", flexDirection:"column", gap:14, marginBottom:22 }}>
                  {cart.map((item,i)=>(
                    <div key={i} style={{ display:"flex", gap:14, alignItems:"center" }}>
                      <div style={{ width:52, height:62, borderRadius:10, overflow:"hidden", background:"#F3F3F1", flexShrink:0 }}>
                        <img src={item.img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
                        <div style={{ display:"none" }}/>
                      </div>
                      <div style={{ flex:1 }}>
                        <p style={{ fontSize:13, fontWeight:600, color:"#111", margin:"0 0 3px" }}>{item.name}</p>
                        <p style={{ fontSize:11, color:"#999", margin:0 }}>Qty: {item.qty} · {item.selectedSize||item.sizes[0]}</p>
                      </div>
                      <span style={{ fontWeight:700, fontSize:14, color:"#111" }}>{fmt(item.price*item.qty)}</span>
                    </div>
                  ))}
                </div>
                <div style={{ display:"flex", gap:12 }}>
                  <button onClick={()=>setStep(2)} style={{ flex:1, background:"none", color:"#555", border:"1.5px solid #E5E5E3", padding:"14px", borderRadius:14, fontWeight:600, fontSize:14, cursor:"pointer" }}>← Back</button>
                  <button onClick={doPlace} style={{ flex:2, background:"#C8963E", color:"#fff", border:"none", padding:"14px", borderRadius:14, fontWeight:700, fontSize:15, cursor:"pointer" }}>Place Order 🎉</button>
                </div>
              </div>
            )}
          </div>

          {/* Summary */}
          <div style={{ background:"#fff", borderRadius:20, padding:22, boxShadow:"0 2px 10px rgba(0,0,0,.05)", position:"sticky", top:96 }}>
            <h3 style={{ fontSize:15, fontWeight:700, color:"#111", marginBottom:16 }}>Order Summary</h3>
            {cart.map((item,i)=>(
              <div key={i} style={{ display:"flex", justifyContent:"space-between", fontSize:12, color:"#666", marginBottom:8 }}>
                <span style={{ flex:1, marginRight:8, whiteSpace:"nowrap", overflow:"hidden", textOverflow:"ellipsis" }}>{item.name} ×{item.qty}</span>
                <span style={{ fontWeight:600, color:"#333", flexShrink:0 }}>{fmt(item.price*item.qty)}</span>
              </div>
            ))}
            <div style={{ borderTop:"1px solid #F0F0EE", marginTop:12, paddingTop:12 }}>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666", marginBottom:8 }}>
                <span>Subtotal</span><span>{fmt(sub)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontSize:13, color:"#666", marginBottom:8 }}>
                <span>Shipping</span>
                <span style={{ color:ship===0?"#10B981":"#666" }}>{ship===0?"FREE":fmt(ship)}</span>
              </div>
              <div style={{ display:"flex", justifyContent:"space-between", fontWeight:700, color:"#111", fontSize:16, marginTop:10, paddingTop:10, borderTop:"1px solid #F0F0EE" }}>
                <span>Total</span><span>{fmt(total)}</span>
              </div>
            </div>
            {savings>0&&<div style={{ background:"#F0FDF4", borderRadius:10, padding:"10px 12px", marginTop:14, textAlign:"center" }}>
              <p style={{ fontSize:11, color:"#059669", fontWeight:600, margin:0 }}>🎉 Saving {fmt(savings)} on this order!</p>
            </div>}
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/OrderConfirmationPage.jsx
// ═══════════════════════════════════════════════════════
function OrderConfirmationPage({ order, nav }) {
  const o = order||{ id:"VL00000001", total:0, date:new Date().toLocaleDateString("en-IN"), delivery:delDate(), items:[] };
  const track = [
    { label:"Order Placed",       done:true,  time:"Just now" },
    { label:"Payment Confirmed",  done:true,  time:"Just now" },
    { label:"Being Packed",       done:false, time:"In 1–2 hours" },
    { label:"Out for Delivery",   done:false, time:"In 4–5 days" },
    { label:"Delivered",          done:false, time:o.delivery },
  ];
  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif", display:"flex", alignItems:"center", justifyContent:"center" }}>
      <div style={{ maxWidth:600, width:"100%", padding:"32px 24px" }}>
        <div style={{ background:"#fff", borderRadius:24, padding:40, boxShadow:"0 4px 24px rgba(0,0,0,.07)", textAlign:"center" }}>
          {/* Success icon */}
          <div style={{ width:80, height:80, background:"#F0FDF4", borderRadius:"50%", display:"flex", alignItems:"center", justifyContent:"center", margin:"0 auto 20px", color:"#10B981" }}>
            {Ico.Check}
          </div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:900, color:"#111", marginBottom:8 }}>Order Confirmed!</h1>
          <p style={{ fontSize:14, color:"#888", marginBottom:28, lineHeight:1.65 }}>Thank you for shopping with Velour. We're preparing your order with care and love.</p>

          {/* Details */}
          <div style={{ background:"#F8F8F6", borderRadius:18, padding:22, marginBottom:28, textAlign:"left" }}>
            <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:16 }}>
              {[["Order ID","#"+o.id],["Estimated Delivery",o.delivery],["Order Date",o.date],["Amount Paid",fmt(o.total)]].map(([l,v])=>(
                <div key={l}>
                  <p style={{ fontSize:11, color:"#aaa", margin:"0 0 4px" }}>{l}</p>
                  <p style={{ fontSize:14, fontWeight:700, color:"#111", margin:0 }}>{v}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Items */}
          {o.items.length>0&&(
            <div style={{ display:"flex", gap:10, justifyContent:"center", marginBottom:28, overflowX:"auto" }}>
              {o.items.slice(0,5).map((item,i)=>(
                <div key={i} style={{ width:52, height:62, borderRadius:10, overflow:"hidden", background:"#F3F3F1", flexShrink:0 }}>
                  <img src={item.img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
                  <div style={{ display:"none" }}/>
                </div>
              ))}
              {o.items.length>5&&<div style={{ width:52, height:62, borderRadius:10, background:"#F0F0EE", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#888" }}>+{o.items.length-5}</div>}
            </div>
          )}

          {/* Timeline */}
          <div style={{ marginBottom:28, textAlign:"left" }}>
            <h3 style={{ fontSize:14, fontWeight:700, color:"#111", marginBottom:16 }}>Order Tracking</h3>
            <div style={{ display:"flex", flexDirection:"column", gap:0 }}>
              {track.map((t,i)=>(
                <div key={i} style={{ display:"flex", gap:14, alignItems:"flex-start" }}>
                  <div style={{ display:"flex", flexDirection:"column", alignItems:"center" }}>
                    <div style={{ width:28, height:28, borderRadius:"50%", background:t.done?"#10B981":"#E5E5E3", display:"flex", alignItems:"center", justifyContent:"center", fontSize:11, fontWeight:700, color:t.done?"#fff":"#999", flexShrink:0 }}>
                      {t.done?"✓":i+1}
                    </div>
                    {i<track.length-1&&<div style={{ width:2, height:24, background:t.done?"#10B981":"#E5E5E3", margin:"3px 0" }}/>}
                  </div>
                  <div style={{ paddingTop:4, flex:1, display:"flex", justifyContent:"space-between", paddingBottom:i<track.length-1?0:0 }}>
                    <span style={{ fontSize:13, fontWeight:t.done?600:400, color:t.done?"#111":"#aaa" }}>{t.label}</span>
                    <span style={{ fontSize:11, color:"#bbb" }}>{t.time}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div style={{ display:"flex", gap:12 }}>
            <button onClick={()=>nav("profile")} style={{ flex:1, background:"none", color:"#555", border:"1.5px solid #E5E5E3", padding:"13px", borderRadius:14, fontWeight:600, fontSize:13, cursor:"pointer" }}>View Orders</button>
            <button onClick={()=>nav("home")} style={{ flex:1, background:"#111", color:"#fff", border:"none", padding:"13px", borderRadius:14, fontWeight:700, fontSize:13, cursor:"pointer" }}>Continue Shopping</button>
          </div>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/LoginPage.jsx
// ═══════════════════════════════════════════════════════
function LoginPage({ nav, onLogin }) {
  const [email, setEmail] = useState("");
  const [pass,  setPass]  = useState("");
  const [showP, setShowP] = useState(false);
  const [loading, setL]   = useState(false);

  const doLogin = e => {
    e.preventDefault();
    if(!email||!pass) return;
    setL(true);
    setTimeout(()=>{ onLogin({ name:email.split("@")[0].replace(/\b\w/g,c=>c.toUpperCase()), email }); nav("home"); },900);
  };

  const Field = ({label,type,val,set}) => (
    <div>
      <label style={{ fontSize:11, fontWeight:700, color:"#555", display:"block", marginBottom:6 }}>{label}</label>
      <input type={type} value={val} onChange={e=>set(e.target.value)} required
        style={{ width:"100%", border:"1.5px solid #E5E5E3", borderRadius:12, padding:"13px 16px", fontSize:14, color:"#111", outline:"none", boxSizing:"border-box", transition:"border-color .2s" }}
        onFocus={e=>e.target.style.borderColor="#C8963E"} onBlur={e=>e.target.style.borderColor="#E5E5E3"}/>
    </div>
  );

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>
      <div style={{ width:"100%", maxWidth:420, padding:"0 24px" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:"#111", marginBottom:8 }}>Welcome Back</h1>
          <p style={{ fontSize:14, color:"#888" }}>Sign in to your Velour account</p>
        </div>
        <div style={{ background:"#fff", borderRadius:24, padding:36, boxShadow:"0 4px 24px rgba(0,0,0,.07)" }}>
          <form onSubmit={doLogin} style={{ display:"flex", flexDirection:"column", gap:18 }}>
            <Field label="Email Address" type="email" val={email} set={setEmail}/>
            <div>
              <label style={{ fontSize:11, fontWeight:700, color:"#555", display:"block", marginBottom:6 }}>Password</label>
              <div style={{ position:"relative" }}>
                <input type={showP?"text":"password"} value={pass} onChange={e=>setPass(e.target.value)} required
                  style={{ width:"100%", border:"1.5px solid #E5E5E3", borderRadius:12, padding:"13px 50px 13px 16px", fontSize:14, color:"#111", outline:"none", boxSizing:"border-box", transition:"border-color .2s" }}
                  onFocus={e=>e.target.style.borderColor="#C8963E"} onBlur={e=>e.target.style.borderColor="#E5E5E3"}/>
                <button type="button" onClick={()=>setShowP(!showP)} style={{ position:"absolute", right:14, top:"50%", transform:"translateY(-50%)", background:"none", border:"none", color:"#aaa", cursor:"pointer", fontSize:12, fontWeight:600 }}>
                  {showP?"Hide":"Show"}
                </button>
              </div>
              <div style={{ textAlign:"right", marginTop:8 }}>
                <button type="button" style={{ fontSize:12, color:"#C8963E", fontWeight:600, border:"none", background:"none", cursor:"pointer" }}>Forgot password?</button>
              </div>
            </div>
            <button type="submit" disabled={loading}
              style={{ background:"#111", color:"#fff", border:"none", padding:"15px", borderRadius:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:loading?.7:1, marginTop:4 }}>
              {loading?"Signing in…":"Sign In"}
            </button>
          </form>
          <div style={{ position:"relative", margin:"22px 0", textAlign:"center" }}>
            <div style={{ borderTop:"1px solid #F0F0EE", position:"absolute", top:"50%", left:0, right:0 }}/>
            <span style={{ background:"#fff", padding:"0 16px", fontSize:12, color:"#bbb", position:"relative" }}>or</span>
          </div>
          <button onClick={()=>{ onLogin({name:"Guest",email:"guest@velour.com"}); nav("home"); }}
            style={{ width:"100%", background:"#F8F8F6", color:"#555", border:"1.5px solid #E5E5E3", padding:"13px", borderRadius:14, fontWeight:600, fontSize:14, cursor:"pointer" }}>
            Continue as Guest
          </button>
          <p style={{ textAlign:"center", fontSize:13, color:"#888", marginTop:20 }}>
            New to Velour?{" "}
            <button onClick={()=>nav("signup")} style={{ color:"#C8963E", fontWeight:700, border:"none", background:"none", cursor:"pointer" }}>Create Account</button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/SignupPage.jsx
// ═══════════════════════════════════════════════════════
function SignupPage({ nav, onLogin }) {
  const [form, setForm] = useState({ name:"", email:"", pass:"", confirm:"" });
  const [loading, setL] = useState(false);
  const [agree, setAgree] = useState(false);

  const doSignup = e => {
    e.preventDefault();
    if(form.pass!==form.confirm){ alert("Passwords don't match"); return; }
    if(!agree){ alert("Please accept the Terms of Service"); return; }
    setL(true);
    setTimeout(()=>{ onLogin({name:form.name, email:form.email}); nav("home"); },900);
  };

  const fields = [
    { key:"name",    label:"Full Name",         type:"text",     ph:"Your full name" },
    { key:"email",   label:"Email Address",     type:"email",    ph:"you@example.com" },
    { key:"pass",    label:"Password",          type:"password", ph:"Minimum 8 characters" },
    { key:"confirm", label:"Confirm Password",  type:"password", ph:"Repeat your password" },
  ];

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>
      <div style={{ width:"100%", maxWidth:420, padding:"32px 24px" }}>
        <div style={{ textAlign:"center", marginBottom:32 }}>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:34, fontWeight:900, color:"#111", marginBottom:8 }}>Join Velour</h1>
          <p style={{ fontSize:14, color:"#888" }}>Create your account to start shopping</p>
        </div>
        <div style={{ background:"#fff", borderRadius:24, padding:36, boxShadow:"0 4px 24px rgba(0,0,0,.07)" }}>
          <form onSubmit={doSignup} style={{ display:"flex", flexDirection:"column", gap:16 }}>
            {fields.map(f=>(
              <div key={f.key}>
                <label style={{ fontSize:11, fontWeight:700, color:"#555", display:"block", marginBottom:6 }}>{f.label}</label>
                <input type={f.type} value={form[f.key]} onChange={e=>setForm(x=>({...x,[f.key]:e.target.value}))} placeholder={f.ph} required
                  style={{ width:"100%", border:"1.5px solid #E5E5E3", borderRadius:12, padding:"13px 16px", fontSize:14, color:"#111", outline:"none", boxSizing:"border-box", transition:"border-color .2s" }}
                  onFocus={e=>e.target.style.borderColor="#C8963E"} onBlur={e=>e.target.style.borderColor="#E5E5E3"}/>
              </div>
            ))}
            <label style={{ display:"flex", alignItems:"flex-start", gap:10, cursor:"pointer" }}>
              <input type="checkbox" checked={agree} onChange={e=>setAgree(e.target.checked)} style={{ marginTop:2, accentColor:"#111" }}/>
              <span style={{ fontSize:12, color:"#666", lineHeight:1.5 }}>I agree to Velour's <span style={{ color:"#111", fontWeight:600 }}>Terms of Service</span> and <span style={{ color:"#111", fontWeight:600 }}>Privacy Policy</span></span>
            </label>
            <button type="submit" disabled={loading}
              style={{ background:"#111", color:"#fff", border:"none", padding:"15px", borderRadius:14, fontWeight:700, fontSize:15, cursor:"pointer", opacity:loading?.7:1, marginTop:4 }}>
              {loading?"Creating account…":"Create Account"}
            </button>
          </form>
          <p style={{ textAlign:"center", fontSize:13, color:"#888", marginTop:22 }}>
            Already have an account?{" "}
            <button onClick={()=>nav("login")} style={{ color:"#C8963E", fontWeight:700, border:"none", background:"none", cursor:"pointer" }}>Sign In</button>
          </p>
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/ProfilePage.jsx
// ═══════════════════════════════════════════════════════
function ProfilePage({ user, orders, nav, onLogout }) {
  const [tab, setTab] = useState("orders");

  if(!user) return (
    <div style={{ paddingTop:92, minHeight:"100vh", display:"flex", alignItems:"center", justifyContent:"center", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ textAlign:"center" }}>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", marginBottom:12 }}>Please sign in</h2>
        <p style={{ color:"#888", marginBottom:24 }}>You need an account to view your profile.</p>
        <button onClick={()=>nav("login")} style={{ background:"#111", color:"#fff", border:"none", padding:"14px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer" }}>Sign In</button>
      </div>
    </div>
  );

  const tabs = [{ id:"orders",label:"📦 My Orders"},{ id:"wishlist",label:"♡ Wishlist"},{ id:"account",label:"👤 Account"}];

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:900, margin:"0 auto", padding:"32px 24px" }}>
        {/* Header card */}
        <div style={{ background:"linear-gradient(135deg,#0F0F0F 0%,#2A2A2A 100%)", borderRadius:24, padding:"32px 36px", marginBottom:24, display:"flex", alignItems:"center", gap:20, flexWrap:"wrap" }}>
          <div style={{ width:72, height:72, borderRadius:"50%", background:"#C8963E", display:"flex", alignItems:"center", justifyContent:"center", fontSize:28, fontWeight:900, color:"#fff", flexShrink:0 }}>
            {user.name[0].toUpperCase()}
          </div>
          <div style={{ flex:1 }}>
            <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:26, fontWeight:900, color:"#fff", margin:"0 0 4px" }}>{user.name}</h1>
            <p style={{ fontSize:13, color:"#888", margin:"0 0 4px" }}>{user.email}</p>
            <p style={{ fontSize:11, color:"#555", margin:0 }}>Member since {new Date().toLocaleDateString("en-IN",{month:"long",year:"numeric"})}</p>
          </div>
          <div style={{ display:"flex", gap:24, textAlign:"center" }}>
            {[["Orders",orders.length],["Wishlist","—"],["Saved","₹"+Math.round(orders.reduce((s,o)=>s+o.total,0)).toLocaleString("en-IN")]].map(([l,v])=>(
              <div key={l}>
                <div style={{ fontSize:20, fontWeight:700, color:"#C8963E" }}>{v}</div>
                <div style={{ fontSize:11, color:"#666", marginTop:2 }}>{l}</div>
              </div>
            ))}
          </div>
          <button onClick={onLogout}
            style={{ background:"none", border:"1.5px solid #333", color:"#888", padding:"9px 20px", borderRadius:50, fontSize:12, fontWeight:600, cursor:"pointer" }}>
            Sign Out
          </button>
        </div>

        {/* Tabs */}
        <div style={{ display:"flex", gap:8, marginBottom:20 }}>
          {tabs.map(t=>(
            <button key={t.id} onClick={()=>setTab(t.id)}
              style={{ padding:"9px 20px", borderRadius:50, fontSize:13, fontWeight:600, border:"none", cursor:"pointer", background:tab===t.id?"#111":"#fff", color:tab===t.id?"#fff":"#555", transition:"all .15s", boxShadow:"0 2px 8px rgba(0,0,0,.05)" }}>
              {t.label}
            </button>
          ))}
        </div>

        {/* Orders */}
        {tab==="orders"&&(
          <div>
            {orders.length===0?(
              <div style={{ background:"#fff", borderRadius:20, padding:60, textAlign:"center", boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                <div style={{ fontSize:56, marginBottom:16 }}>📦</div>
                <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:900, color:"#111", marginBottom:8 }}>No orders yet</h3>
                <p style={{ color:"#888", marginBottom:24 }}>Your order history will appear here once you make a purchase.</p>
                <button onClick={()=>nav("products",{})} style={{ background:"#111", color:"#fff", border:"none", padding:"14px 32px", borderRadius:50, fontWeight:700, cursor:"pointer" }}>Start Shopping</button>
              </div>
            ):(
              <div style={{ display:"flex", flexDirection:"column", gap:14 }}>
                {orders.map(o=>(
                  <div key={o.id} style={{ background:"#fff", borderRadius:20, padding:22, boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
                    <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:16, flexWrap:"wrap", gap:8 }}>
                      <div>
                        <p style={{ fontSize:11, color:"#aaa", margin:"0 0 3px" }}>Order #{o.id}</p>
                        <p style={{ fontSize:14, fontWeight:700, color:"#111", margin:"0 0 3px" }}>Placed on {o.date}</p>
                        <p style={{ fontSize:12, color:"#888", margin:0 }}>Expected by {o.delivery}</p>
                      </div>
                      <div style={{ textAlign:"right" }}>
                        <span style={{ background:"#F0FDF4", color:"#059669", fontSize:11, fontWeight:700, padding:"5px 12px", borderRadius:20 }}>{o.status}</span>
                        <p style={{ fontWeight:700, color:"#111", fontSize:16, margin:"8px 0 0" }}>{fmt(o.total)}</p>
                      </div>
                    </div>
                    <div style={{ display:"flex", gap:10, overflowX:"auto" }}>
                      {o.items?.slice(0,6).map((item,i)=>(
                        <div key={i} style={{ width:52, height:62, borderRadius:10, overflow:"hidden", background:"#F3F3F1", flexShrink:0 }}>
                          <img src={item.img} alt="" style={{ width:"100%", height:"100%", objectFit:"cover" }} onError={imgFallback}/>
                          <div style={{ display:"none" }}/>
                        </div>
                      ))}
                      {o.items?.length>6&&<div style={{ width:52, height:62, borderRadius:10, background:"#F0F0EE", flexShrink:0, display:"flex", alignItems:"center", justifyContent:"center", fontSize:12, fontWeight:700, color:"#888" }}>+{o.items.length-6}</div>}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* Wishlist redirect */}
        {tab==="wishlist"&&(
          <div style={{ background:"#fff", borderRadius:20, padding:40, textAlign:"center", boxShadow:"0 2px 10px rgba(0,0,0,.05)" }}>
            <div style={{ fontSize:48, marginBottom:14 }}>♡</div>
            <h3 style={{ fontFamily:"'Playfair Display',serif", fontSize:22, fontWeight:900, color:"#111", marginBottom:8 }}>Your Wishlist</h3>
            <p style={{ color:"#888", marginBottom:22 }}>View and manage all your saved items.</p>
            <button onClick={()=>nav("wishlist")} style={{ background:"#111", color:"#fff", border:"none", padding:"13px 30px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer" }}>View Wishlist →</button>
          </div>
        )}

        {/* Account details */}
        {tab==="account"&&(
          <div style={{ background:"#fff", borderRadius:20, padding:28, boxShadow:"0 2px 10px rgba(0,0,0,.05)", maxWidth:520 }}>
            <h3 style={{ fontSize:17, fontWeight:700, color:"#111", marginBottom:20 }}>Account Details</h3>
            {[["Full Name",user.name],["Email Address",user.email],["Phone","Not added"],["Date of Birth","Not added"],["Gender","Not specified"]].map(([l,v])=>(
              <div key={l} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"14px 0", borderBottom:"1px solid #F5F5F5" }}>
                <span style={{ fontSize:13, color:"#888" }}>{l}</span>
                <span style={{ fontSize:13, fontWeight:600, color:"#111" }}>{v}</span>
              </div>
            ))}
            <button style={{ marginTop:22, width:"100%", border:"1.5px solid #E5E5E3", color:"#555", background:"none", padding:"13px", borderRadius:12, fontWeight:600, fontSize:14, cursor:"pointer" }}>
              Edit Profile
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/pages/WishlistPage.jsx
// ═══════════════════════════════════════════════════════
function WishlistPage({ wishlist, addCart, toggleWish, nav }) {
  if(wishlist.length===0) return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", display:"flex", alignItems:"center", justifyContent:"center", fontFamily:"Inter,sans-serif" }}>
      <div style={{ textAlign:"center" }}>
        <div style={{ fontSize:72, marginBottom:20 }}>🤍</div>
        <h2 style={{ fontFamily:"'Playfair Display',serif", fontSize:28, fontWeight:900, color:"#111", marginBottom:10 }}>Your wishlist is empty</h2>
        <p style={{ color:"#888", marginBottom:28 }}>Save items you love — click the ♡ on any product.</p>
        <button onClick={()=>nav("products",{})} style={{ background:"#111", color:"#fff", border:"none", padding:"14px 36px", borderRadius:50, fontWeight:700, fontSize:14, cursor:"pointer" }}>Discover Products</button>
      </div>
    </div>
  );

  return (
    <div style={{ paddingTop:92, minHeight:"100vh", background:"#F8F8F6", fontFamily:"Inter,sans-serif" }}>
      <div style={{ maxWidth:1280, margin:"0 auto", padding:"32px 24px" }}>
        <div style={{ display:"flex", alignItems:"center", justifyContent:"space-between", marginBottom:28, flexWrap:"wrap", gap:12 }}>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:30, fontWeight:900, color:"#111", margin:0 }}>
            My Wishlist <span style={{ fontSize:16, fontWeight:400, color:"#aaa" }}>({wishlist.length} items)</span>
          </h1>
          <button onClick={()=>wishlist.forEach(p=>addCart(p))}
            style={{ background:"#C8963E", color:"#fff", border:"none", padding:"12px 24px", borderRadius:50, fontWeight:700, fontSize:13, cursor:"pointer" }}>
            Add All to Cart
          </button>
        </div>
        <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:20 }} className="prod-grid">
          {wishlist.map(p=><ProductCard key={p.id} p={p} onAdd={()=>addCart(p)} onWish={()=>toggleWish(p)} onClick={()=>nav("product",{product:p})} wishlisted={true}/>)}
        </div>
      </div>
    </div>
  );
}

// ═══════════════════════════════════════════════════════
// /src/App.jsx — Root application
// ═══════════════════════════════════════════════════════
export default function App() {
  const [pg, setPg]         = useState({ name:"home", params:{} });
  const [cart, setCart]     = useState([]);
  const [wishlist, setWL]   = useState([]);
  const [user, setUser]     = useState(null);
  const [orders, setOrders] = useState([]);
  const [toasts, setToasts] = useState([]);
  const [search, setSearch] = useState("");

  const nav = (name, params={}) => { setPg({name,params}); setTimeout(()=>window.scrollTo({top:0,behavior:"smooth"}),50); };

  const showToast = msg => {
    const id = Date.now();
    setToasts(t=>[...t,{id,msg}]);
    setTimeout(()=>setToasts(t=>t.filter(x=>x.id!==id)), 3000);
  };

  const addCart = prod => {
    setCart(prev => {
      const idx = prev.findIndex(i=>i.id===prod.id && i.selectedSize===prod.selectedSize);
      if(idx>=0){ const n=[...prev]; n[idx]={...n[idx],qty:n[idx].qty+(prod.qty||1)}; return n; }
      return [...prev,{...prod,qty:prod.qty||1}];
    });
    showToast(`${prod.name} added to cart!`);
  };
  const updateQty = (idx,qty) => { if(qty<=0){ setCart(c=>c.filter((_,i)=>i!==idx)); return; } setCart(c=>c.map((x,i)=>i===idx?{...x,qty}:x)); };
  const removeItem = idx => setCart(c=>c.filter((_,i)=>i!==idx));
  const toggleWish = prod => {
    setWL(prev=>{
      const ex=prev.some(p=>p.id===prod.id);
      showToast(ex?"Removed from wishlist":"Added to wishlist ♡");
      return ex?prev.filter(p=>p.id!==prod.id):[...prev,prod];
    });
  };
  const placeOrder = order => { setOrders(o=>[order,...o]); setCart([]); };

  const cp = { nav, addCart, toggleWish, wishlist, showToast };

  const renderPage = () => {
    const {name,params} = pg;
    if(name==="home")               return <HomePage {...cp}/>;
    if(name==="login")              return <LoginPage nav={nav} onLogin={setUser}/>;
    if(name==="signup")             return <SignupPage nav={nav} onLogin={setUser}/>;
    if(name==="products")           return <ProductsPage {...cp} params={params}/>;
    if(name==="product")            return <ProductDetailPage {...cp} p={params.product}/>;
    if(name==="cart")               return <CartPage cart={cart} nav={nav} updateQty={updateQty} removeItem={removeItem} user={user}/>;
    if(name==="checkout")           return <CheckoutPage cart={cart} nav={nav} placeOrder={placeOrder} user={user}/>;
    if(name==="order-confirmation") return <OrderConfirmationPage order={params.order} nav={nav}/>;
    if(name==="profile")            return <ProfilePage user={user} orders={orders} nav={nav} onLogout={()=>{ setUser(null); nav("home"); }}/>;
    if(name==="wishlist")           return <WishlistPage wishlist={wishlist} addCart={addCart} toggleWish={toggleWish} nav={nav}/>;
    return <HomePage {...cp}/>;
  };

  const showFooter = !["checkout","order-confirmation","login","signup"].includes(pg.name);

  return (
    <>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;0,800;0,900;1,700&family=Inter:wght@300;400;500;600;700&display=swap');
        *, *::before, *::after { box-sizing: border-box; margin: 0; padding: 0; font-family: 'Inter', system-ui, sans-serif; }
        body { background: #fff; }
        @keyframes marquee { 0%{transform:translateX(0)} 100%{transform:translateX(-50%)} }
        @keyframes slideUp { from{opacity:0;transform:translateY(12px)} to{opacity:1;transform:translateY(0)} }
        input, button { font-family: inherit; }
        ::-webkit-scrollbar { width: 6px; height: 6px; }
        ::-webkit-scrollbar-track { background: #F5F5F5; }
        ::-webkit-scrollbar-thumb { background: #D0D0CE; border-radius: 4px; }
        ::-webkit-scrollbar-thumb:hover { background: #B0B0AE; }
        @media (max-width: 768px) {
          .hide-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .prod-grid   { grid-template-columns: repeat(2,1fr) !important; }
          .cat-grid    { grid-template-columns: repeat(2,1fr) !important; }
          .trust-grid  { grid-template-columns: repeat(2,1fr) !important; }
          .footer-grid { grid-template-columns: 1fr 1fr !important; }
          .detail-grid { grid-template-columns: 1fr !important; }
          .cart-grid   { grid-template-columns: 1fr !important; }
          .checkout-grid { grid-template-columns: 1fr !important; }
        }
        @media (max-width: 480px) {
          .prod-grid { grid-template-columns: 1fr 1fr !important; gap: 12px !important; }
          .cat-grid  { grid-template-columns: 1fr 1fr !important; }
        }
      `}</style>
      <div style={{ minHeight:"100vh", background:"#fff" }}>
        <Navbar nav={nav} cart={cart} wishlist={wishlist} user={user} setSearch={setSearch}/>
        <main>{renderPage()}</main>
        {showFooter && <Footer nav={nav}/>}
        <Toast toasts={toasts}/>
      </div>
    </>
  );
}
