import { useEffect, useMemo, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  ShoppingBag,
  Heart,
  X,
  Menu,
  ArrowRight,
  Sparkles,
  Plus,
  Minus,
  ShieldCheck,
  Truck,
  RefreshCcw,
} from "lucide-react";

const Button = ({ children, className = "", type = "button", ...props }) => (
  <button type={type} className={`px-4 py-2 ${className}`} {...props}>
    {children}
  </button>
);

const Card = ({ children, className = "" }) => <div className={className}>{children}</div>;
const CardContent = ({ children, className = "" }) => <div className={className}>{children}</div>;
const Input = ({ className = "", ...props }) => <input {...props} className={`px-4 ${className}`} />;

const sizes = ["XS", "S", "M", "L", "XL"];

const frontHeroImages = [
  "https://i.imgur.com/dOglHEn.jpg",
  "https://i.imgur.com/EGKP5pI.jpg",
  "https://i.imgur.com/D7dx3Qa.jpg",
  "https://i.imgur.com/7pKNTYi.jpg",
];

const products = [
  {
    id: 1,
    name: "Ivory Lace Set",
    price: 59,
    rating: 4.9,
    reviews: 124,
    heroImage: "https://i.imgur.com/Yjalxq3.png",
    images: ["https://i.imgur.com/P2j15Nb.png", "https://i.imgur.com/O9KmDcx.png"],
    description:
      "Designed for comfort and confidence, with lightweight lace and a sculpted fit that moves with your body.",
    bullets: ["Soft stretch lace", "Breathable and lightweight", "Elegant everyday fit"],
  },
  {
    id: 2,
    name: "After Dark Set",
    price: 64,
    rating: 4.8,
    reviews: 96,
    images: ["https://i.imgur.com/sqY7rrv.png"],
    description:
      "A sharper silhouette for evening energy, made to feel daring, smooth, and memorable from the first layer.",
    bullets: ["Smooth supportive fit", "Statement evening styling", "Limited drop piece"],
  },
  {
    id: 3,
    name: "Blush Silk Chemise",
    price: 49,
    rating: 4.7,
    reviews: 88,
    heroImage: "https://i.imgur.com/s0Xn9MG.png",
    images: ["https://i.imgur.com/ZRIzUJ4.png", "https://i.imgur.com/7nZF4SL.png"],
    description:
      "Soft drape, fluid movement, and a lighter feel made for slower nights and polished comfort.",
    bullets: ["Silky lightweight fabric", "Soft relaxed drape", "Comfort-led luxury"],
  },
  {
    id: 4,
    name: "Champagne Lace Set",
    price: 74,
    rating: 4.9,
    reviews: 112,
    heroImage: "https://i.imgur.com/j5TgchT.png",
    images: ["https://i.imgur.com/zOOD3L9.png", "https://i.imgur.com/ouQzSfb.png"],
    description:
      "Refined lace in a softer tone, balancing premium structure with an elegant, barely-there feel.",
    bullets: ["Soft-touch lace", "Comfort stretch finish", "Polished romantic tone"],
  },
  {
    id: 5,
    name: "Noir Desire Set",
    price: 69,
    rating: 4.8,
    reviews: 103,
    images: ["https://i.imgur.com/KSXIypQ.png"],
    description:
      "Clean, dark, and high-impact. A focused statement set designed to feel bold without overdoing it.",
    bullets: ["Strong silhouette", "Light supportive structure", "Night edit essential"],
  },
];

const afterDarkHeroImage = "https://i.imgur.com/ElCfm45.png";
const afterDarkIds = [2, 5];

function ProductCard({
  product,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
  isSaved,
  dark = false,
  addedToCartId,
}) {
  const images = product.images?.length ? product.images : product.heroImage ? [product.heroImage] : [];
  const [imgIndex, setImgIndex] = useState(0);

  useEffect(() => {
    setImgIndex(0);
  }, [product.id]);

  const activeImage = images[imgIndex] || images[0] || product.heroImage || "";
  const justAdded = addedToCartId === product.id;

  return (
    <motion.div whileHover={{ y: -8 }}>
      <Card
        className={`group overflow-hidden rounded-[28px] ${
          dark
            ? "border border-white/10 bg-black/30 shadow-[0_0_40px_rgba(255,0,90,0.12)]"
            : "bg-white shadow-[0_12px_35px_rgba(0,0,0,0.06)] transition hover:shadow-[0_18px_45px_rgba(0,0,0,0.1)]"
        }`}
      >
        <div className="relative">
          <img
            src={activeImage}
            alt={product.name}
            onMouseEnter={() => {
              if (!dark && images.length > 1) setImgIndex(1);
            }}
            onMouseLeave={() => {
              if (!dark) setImgIndex(0);
            }}
            className={`h-[420px] w-full object-cover object-[center_18%] transition duration-500 ${
              dark ? "" : "group-hover:scale-[1.03]"
            }`}
          />

          {dark ? (
            <>
              <div className="absolute left-4 top-4 rounded-full bg-red-500 px-3 py-1 text-xs text-white">
                LIMITED
              </div>
              <div className="absolute bottom-4 right-4 rounded-full bg-white px-3 py-1 text-xs text-black">
                Night Edit
              </div>
            </>
          ) : (
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              className={`absolute right-4 top-4 rounded-full px-3 py-1 text-[10px] uppercase tracking-[0.22em] ${
                isSaved ? "bg-black text-white" : "bg-[#f3eee9] text-neutral-600"
              }`}
            >
              {isSaved ? "Saved" : "Save"}
            </button>
          )}
        </div>

        {!dark && images.length > 1 ? (
          <div className="flex gap-2 px-6 pt-4">
            {images.map((_, index) => (
              <button
                key={index}
                type="button"
                onClick={() => setImgIndex(index)}
                className={`h-3 w-3 rounded-full ${imgIndex === index ? "bg-black" : "bg-neutral-300"}`}
                aria-label={`View image ${index + 1}`}
              />
            ))}
          </div>
        ) : null}

        <CardContent className="p-6">
          <h4 className={`font-medium ${dark ? "text-white" : "text-neutral-900"}`}>{product.name}</h4>
          <p className={`mt-1 text-sm ${dark ? "text-white/60" : "text-neutral-500"}`}>${product.price}</p>

          <div className="mt-2 flex items-center gap-2 text-sm">
            <span className="text-yellow-500">★★★★★</span>
            <span className={dark ? "text-white/60" : "text-neutral-500"}>
              {product.rating} ({product.reviews})
            </span>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-3">
            <Button
              className={
                dark
                  ? "rounded-full bg-white text-black transition duration-200 hover:scale-[1.02] hover:bg-neutral-100 active:scale-[0.98]"
                  : "rounded-full bg-black text-white transition duration-200 hover:scale-[1.02] hover:bg-neutral-800 active:scale-[0.98]"
              }
              onClick={() => onQuickView(product)}
            >
              Quick View
            </Button>
            <Button
              className={
                dark
                  ? "rounded-full bg-red-500 text-white transition duration-200 hover:scale-[1.02] hover:bg-red-600 active:scale-[0.98]"
                  : "rounded-full border border-black/10 bg-white transition duration-200 hover:scale-[1.02] hover:bg-neutral-50 active:scale-[0.98]"
              }
              onClick={() => onAddToCart(product)}
            >
              {justAdded ? "Added ✓" : "Add to Cart"}
            </Button>
          </div>
        </CardContent>
      </Card>
    </motion.div>
  );
}

export default function VelouraLuxury() {
  const [frontHeroIndex, setFrontHeroIndex] = useState(0);
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [selected, setSelected] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState("M");
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [wishlist, setWishlist] = useState([]);
  const [menuOpen, setMenuOpen] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [addedToCartId, setAddedToCartId] = useState(null);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrontHeroIndex((prev) => (prev + 1) % frontHeroImages.length);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  const total = useMemo(() => cart.reduce((sum, item) => sum + item.price * item.qty, 0), [cart]);

  const main = products.filter((p) => !afterDarkIds.includes(p.id));
  const afterDark = products.filter((p) => afterDarkIds.includes(p.id));

  const scrollToId = (id) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const openProduct = (product) => {
    setSelected(product);
    setSelectedSize("M");
    setSelectedImage(0);
  };

  const addToCart = (product) => {
    const previewImage = product.images?.[0] || product.heroImage || "";
    const existingIndex = cart.findIndex((item) => item.id === product.id && item.size === selectedSize);

    if (existingIndex >= 0) {
      const updated = [...cart];
      updated[existingIndex] = { ...updated[existingIndex], qty: updated[existingIndex].qty + 1 };
      setCart(updated);
    } else {
      setCart([...cart, { ...product, image: previewImage, size: selectedSize, qty: 1 }]);
    }

    setAddedToCartId(product.id);
    setTimeout(() => setAddedToCartId(null), 1400);
    setCartOpen(true);
  };

  const removeFromCart = (indexToRemove) => {
    setCart(cart.filter((_, index) => index !== indexToRemove));
  };

  const updateQty = (index, change) => {
    const updated = [...cart];
    updated[index].qty += change;
    if (updated[index].qty <= 0) updated.splice(index, 1);
    setCart(updated);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => (prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]));
  };

  const handleSubscribe = () => {
    const trimmed = email.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setEmailError("Enter a valid email address");
      return;
    }
    setEmailError("");
    setSubscribed(true);
  };

  const selectedGallery = selected ? (selected.images || []).filter(Boolean) : [];

  return (
    <div className="min-h-screen bg-[#f6efe9] text-neutral-900">
      <div className="bg-[#171311] px-6 py-2 text-center text-[11px] uppercase tracking-[0.28em] text-white/90">
        Free shipping over $60 · Limited after dark drop
      </div>

      <header className="sticky top-0 z-40 border-b border-black/5 bg-[#f6efe9]/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5 md:px-10">
          <div className="flex items-center gap-4">
            <button
              type="button"
              onClick={() => setMenuOpen((v) => !v)}
              className="rounded-full border border-black/10 p-2 md:hidden"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div>
              <p className="text-[10px] uppercase tracking-[0.45em] text-neutral-500">Lingerie House</p>
              <h1 className="text-lg font-semibold tracking-[0.38em]">VELOURA</h1>
            </div>
          </div>

          <nav className="hidden items-center gap-8 text-sm text-neutral-600 md:flex">
            <button type="button" onClick={() => scrollToId("new-in")} className="transition hover:text-black">
              New In
            </button>
            <button type="button" onClick={() => scrollToId("collection")} className="transition hover:text-black">
              Collection
            </button>
            <button type="button" onClick={() => scrollToId("after-dark")} className="transition hover:text-black">
              After Dark
            </button>
            <button type="button" onClick={() => scrollToId("join")} className="transition hover:text-black">
              Join
            </button>
          </nav>

          <div className="flex items-center gap-4">
            <button type="button" onClick={() => scrollToId("wishlist")} className="rounded-full border border-black/10 p-2">
              <Heart className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => setCartOpen(true)}
              className="flex items-center gap-2 rounded-full bg-black px-4 py-2 text-white"
            >
              <ShoppingBag className="h-4 w-4" />
              <span className="text-sm">{cart.length}</span>
            </button>
          </div>
        </div>
      </header>

      {menuOpen ? (
        <div className="border-b border-black/5 bg-white px-6 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm text-neutral-700">
            <button type="button" onClick={() => { scrollToId("new-in"); setMenuOpen(false); }}>
              New In
            </button>
            <button type="button" onClick={() => { scrollToId("collection"); setMenuOpen(false); }}>
              Collection
            </button>
            <button type="button" onClick={() => { scrollToId("after-dark"); setMenuOpen(false); }}>
              After Dark
            </button>
            <button type="button" onClick={() => { scrollToId("join"); setMenuOpen(false); }}>
              Join
            </button>
          </div>
        </div>
      ) : null}

      <section id="new-in" className="mx-auto max-w-7xl px-6 py-12 md:px-10 md:py-16">
        <div className="grid items-center gap-8 md:grid-cols-[0.78fr_1.22fr]">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full bg-white px-4 py-2 text-xs uppercase tracking-[0.28em] text-neutral-600 shadow-sm">
              <Sparkles className="h-3.5 w-3.5" /> New season editorial
            </div>
            <h2 className="mt-6 text-5xl font-semibold leading-[1.02] md:text-7xl">
              Designed to be
              <br /> unforgettable
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-neutral-600">
              Soft structure, clean lines, and a darker edge where it matters. Veloura is built to feel modern, confident, and a little dangerous.
            </p>

            <div className="mt-8 flex flex-wrap gap-4">
              <Button className="rounded-full bg-black px-8 py-3 text-white transition duration-200 hover:scale-[1.02] hover:bg-neutral-800 active:scale-[0.98]" onClick={() => scrollToId("collection")}>
                Shop Collection
              </Button>
              <Button className="rounded-full border border-black/10 bg-white px-8 py-3 text-black transition duration-200 hover:scale-[1.02] hover:bg-neutral-50 active:scale-[0.98]" onClick={() => scrollToId("after-dark")}>
                Explore After Dark <ArrowRight className="ml-2 inline h-4 w-4" />
              </Button>
            </div>
          </div>

          <div className="relative h-[720px] overflow-hidden rounded-[36px] bg-[linear-gradient(135deg,#2a1d18_0%,#0f0b0b_100%)] shadow-[0_24px_70px_rgba(0,0,0,0.22)]">
            <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(255,220,180,0.2),transparent_35%)]" />

            {frontHeroImages.map((img, index) => {
              const offset = (index - frontHeroIndex + frontHeroImages.length) % frontHeroImages.length;
              const layout = [
                "left-[18%] top-[6%] z-30 h-[86%] w-[34%] opacity-100",
                "right-[8%] top-[16%] z-20 h-[62%] w-[24%] opacity-90",
                "left-[4%] top-[18%] z-10 h-[52%] w-[22%] opacity-70",
                "right-[30%] top-[6%] z-0 h-[30%] w-[16%] opacity-50",
              ][offset];

              return (
                <motion.img
                  key={img}
                  src={img}
                  alt={`Veloura hero ${index + 1}`}
                  className={`absolute rounded-[26px] object-cover object-top shadow-[0_20px_50px_rgba(0,0,0,0.28)] ${layout}`}
                  initial={false}
                  animate={{
                    scale: offset === 0 ? 1 : 0.98,
                    rotate: offset === 0 ? 0 : offset === 1 ? 2 : offset === 2 ? -2 : 1,
                  }}
                  transition={{ duration: 0.9, ease: "easeOut" }}
                />
              );
            })}

            <div className="absolute bottom-6 left-6 z-40 rounded-full bg-white/90 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-black backdrop-blur">
              Veloura campaign 01
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-4 md:px-10">
        <div className="grid gap-4 rounded-[28px] bg-white px-6 py-5 shadow-sm md:grid-cols-3">
          <div className="flex items-center gap-3">
            <Truck className="h-4 w-4" />
            <div>
              <p className="text-sm font-medium">Free Shipping</p>
              <p className="text-xs text-neutral-500">On orders over $60</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <RefreshCcw className="h-4 w-4" />
            <div>
              <p className="text-sm font-medium">30-Day Returns</p>
              <p className="text-xs text-neutral-500">Easy exchanges and returns</p>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <ShieldCheck className="h-4 w-4" />
            <div>
              <p className="text-sm font-medium">Secure Checkout</p>
              <p className="text-xs text-neutral-500">Protected payment experience</p>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-10 md:px-10">
        <div className="grid gap-6 md:grid-cols-3">
          {main.map((product) => (
            <div key={product.id} className="relative overflow-hidden rounded-[28px]">
              <img
                src={product.heroImage || product.images[0]}
                alt={product.name}
                className="h-[460px] w-full object-cover object-[center_18%]"
              />
              <div className="absolute inset-0 bg-black/20" />
              <div className="absolute bottom-6 left-6 text-white">
                <h3 className="text-2xl font-semibold">{product.name}</h3>
                <button type="button" onClick={() => openProduct(product)} className="mt-2 text-sm underline">
                  Shop Now
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section id="collection" className="mx-auto max-w-7xl px-6 py-16 md:px-10">
        <div className="mb-10 flex items-end justify-between gap-6">
          <div>
            <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">Collection</p>
            <h3 className="mt-2 text-3xl font-semibold">Everyday Icons</h3>
          </div>
        </div>

        <div className="grid gap-10 md:grid-cols-3">
          {main.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onQuickView={openProduct}
              onAddToCart={addToCart}
              onToggleWishlist={toggleWishlist}
              isSaved={wishlist.includes(product.id)}
              addedToCartId={addedToCartId}
            />
          ))}
        </div>
      </section>

      <section id="after-dark" className="mt-8 bg-[linear-gradient(180deg,#0e0b0b_0%,#1b1013_100%)] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6 md:px-10">
          <div className="relative mb-12 overflow-hidden rounded-[36px]">
            <img
              src={afterDarkHeroImage}
              alt="After Dark main campaign"
              className="h-[620px] w-full object-cover object-[center_18%]"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
            <div className="absolute bottom-10 left-10 max-w-lg">
              <p className="text-xs uppercase tracking-[0.3em] text-red-400">Exclusive Drop</p>
              <h3 className="mt-3 text-5xl font-semibold leading-tight">After Dark</h3>
              <p className="mt-4 text-white/70">
                Designed for bold nights and statement energy. Limited pieces, no restocks.
              </p>
              <button
                type="button"
                onClick={() => openProduct(afterDark[0])}
                className="mt-6 rounded-full bg-white px-6 py-3 text-sm text-black transition duration-200 hover:scale-[1.02] hover:bg-neutral-200 active:scale-[0.98]"
              >
                Shop After Dark
              </button>
            </div>
            <div className="absolute top-6 left-6 rounded-full bg-white/90 px-4 py-2 text-[11px] uppercase tracking-[0.28em] text-black">
              Limited Campaign
            </div>
          </div>

          <div className="mb-10 flex items-end justify-between gap-6">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-red-400">Night Edit</p>
              <h4 className="mt-2 text-3xl font-semibold">Dark essentials</h4>
            </div>
            <p className="hidden max-w-sm text-sm leading-6 text-white/60 md:block">
              Two statement pieces, curated to keep the collection sharp, exclusive, and premium.
            </p>
          </div>

          <div className="grid gap-10 md:grid-cols-2">
            {afterDark.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                onQuickView={openProduct}
                onAddToCart={addToCart}
                onToggleWishlist={toggleWishlist}
                isSaved={wishlist.includes(product.id)}
                dark
                addedToCartId={addedToCartId}
              />
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-8 md:px-10">
        <div className="rounded-[32px] bg-[#eadfd6] px-8 py-10 text-center shadow-sm">
          <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">The Veloura standard</p>
          <h3 className="mt-3 text-3xl font-semibold">Softness with a darker edge</h3>
          <p className="mx-auto mt-4 max-w-2xl text-neutral-600">
            Veloura is built around contrast — softness and strength, minimal design with a darker edge. Every piece is designed to feel polished, flattering, and quietly powerful.
          </p>
        </div>
      </section>

      <section id="wishlist" className="mx-auto max-w-7xl px-6 pb-6 md:px-10">
        {wishlist.length > 0 ? (
          <div className="rounded-[28px] bg-white p-6 shadow-sm">
            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">Saved</p>
                <h3 className="mt-2 text-2xl font-semibold">Your Wishlist</h3>
              </div>
              <p className="text-sm text-neutral-500">
                {wishlist.length} item{wishlist.length > 1 ? "s" : ""}
              </p>
            </div>
            <div className="mt-6 grid gap-4 md:grid-cols-3">
              {products.filter((product) => wishlist.includes(product.id)).map((product) => (
                <div key={product.id} className="rounded-[22px] bg-[#f8f4ef] p-4">
                  <img
                    src={product.heroImage || product.images[0]}
                    alt={product.name}
                    className="h-48 w-full rounded-[18px] object-cover"
                  />
                  <div className="mt-3 flex items-start justify-between gap-3">
                    <div>
                      <p className="font-medium">{product.name}</p>
                      <p className="text-sm text-neutral-500">${product.price}</p>
                    </div>
                    <Button className="rounded-full bg-black text-sm text-white" onClick={() => openProduct(product)}>
                      View
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : null}
      </section>

      <section id="join" className="mx-auto max-w-7xl px-6 py-20 md:px-10">
        <div className="overflow-hidden rounded-[32px] bg-[linear-gradient(135deg,#e8ddd2_0%,#f5eee7_100%)] p-8 md:p-12">
          <div className="grid items-center gap-8 md:grid-cols-[0.9fr_1.1fr]">
            <div>
              <p className="text-xs uppercase tracking-[0.28em] text-neutral-500">Private access</p>
              <h3 className="mt-3 text-4xl font-semibold">Register your email and get 10% off</h3>
              <p className="mt-4 max-w-md text-neutral-600">
                Be first to see new drops, exclusive codes, and private After Dark releases before everyone else.
              </p>
            </div>

            <div>
              {!subscribed ? (
                <div className="rounded-[28px] bg-white p-5 shadow-sm">
                  <p className="text-sm text-neutral-500">Your first-order code will be sent instantly.</p>
                  <div className="mt-4 flex flex-col gap-3 md:flex-row">
                    <Input
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email"
                      className="h-12 rounded-full border border-black/10"
                    />
                    <Button className="h-12 rounded-full bg-black px-7 text-white transition duration-200 hover:scale-[1.02] hover:bg-neutral-800 active:scale-[0.98]" onClick={handleSubscribe}>
                      Get 10% Off
                    </Button>
                  </div>
                  {emailError ? <p className="mt-3 text-sm text-red-600">{emailError}</p> : null}
                </div>
              ) : (
                <div className="rounded-[28px] bg-white p-6 shadow-sm">
                  <p className="text-sm uppercase tracking-[0.25em] text-green-700">You’re in</p>
                  <h4 className="mt-2 text-2xl font-semibold">Your code: VEL10</h4>
                  <p className="mt-2 text-neutral-600">
                    Use it on your first order and keep an eye on your inbox for exclusive drops.
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <AnimatePresence>
        {selected ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
            <motion.div initial={{ scale: 0.96, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} exit={{ scale: 0.96, opacity: 0 }} className="w-full max-w-2xl rounded-2xl bg-white p-6">
              <div className="grid gap-6 md:grid-cols-[1fr_0.9fr]">
                <div>
                  <img
                    src={selectedGallery[selectedImage] || selectedGallery[0] || selected.heroImage}
                    alt={selected.name}
                    className="h-[420px] w-full rounded-xl object-cover transition duration-300"
                  />
                  <div className="mt-3 grid grid-cols-3 gap-3">
                    {selectedGallery.map((img, index) => (
                      <button
                        key={index}
                        type="button"
                        onClick={() => setSelectedImage(index)}
                        className={`overflow-hidden rounded-lg border-2 ${selectedImage === index ? "border-black" : "border-transparent"}`}
                      >
                        <img src={img} alt={`${selected.name} ${index + 1}`} className="h-24 w-full object-cover" />
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <div className="flex justify-between gap-4">
                    <h3 className="text-2xl font-semibold">{selected.name}</h3>
                    <button type="button" onClick={() => setSelected(null)}>
                      <X />
                    </button>
                  </div>

                  <p className="mt-2 text-neutral-500">${selected.price}</p>
                  <div className="mt-3 flex items-center gap-2 text-sm">
                    <span className="text-yellow-500">★★★★★</span>
                    <span className="text-neutral-500">{selected.rating} ({selected.reviews})</span>
                  </div>

                  <p className="mt-5 text-sm leading-6 text-neutral-600">{selected.description}</p>

                  <div className="mt-4 space-y-2 text-sm text-neutral-700">
                    {selected.bullets?.map((bullet) => (
                      <div key={bullet} className="flex items-center gap-2">
                        <span className="h-1.5 w-1.5 rounded-full bg-black" />
                        <span>{bullet}</span>
                      </div>
                    ))}
                  </div>

                  <div className="mt-5 flex gap-2">
                    {sizes.map((size) => (
                      <button
                        key={size}
                        type="button"
                        onClick={() => setSelectedSize(size)}
                        className={`rounded-full border px-3 py-1 ${selectedSize === size ? "bg-black text-white" : ""}`}
                      >
                        {size}
                      </button>
                    ))}
                  </div>

                  <Button className="mt-6 w-full rounded-full bg-black text-white transition duration-200 hover:scale-[1.01] hover:bg-neutral-800 active:scale-[0.98]" onClick={() => { addToCart(selected); setSelected(null); }}>
                    {addedToCartId === selected.id ? "Added ✓" : "Add to Cart"}
                  </Button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>

      <AnimatePresence>
        {cartOpen ? (
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 z-50 flex justify-end bg-black/40">
            <motion.div initial={{ x: 360 }} animate={{ x: 0 }} exit={{ x: 360 }} className="h-full w-[380px] bg-white p-6">
              <div className="mb-4 flex justify-between">
                <h3>Cart</h3>
                <button type="button" onClick={() => setCartOpen(false)}>
                  <X />
                </button>
              </div>

              <div className="space-y-4">
                {cart.map((item, i) => (
                  <div key={`${item.id}-${item.size}-${i}`} className="flex gap-3 rounded-2xl bg-[#f8f4ef] p-3">
                    <img src={item.image} alt={item.name} className="h-16 w-16 rounded-xl object-cover" />
                    <div className="flex-1">
                      <p className="font-medium">{item.name}</p>
                      <p className="text-xs text-neutral-500">Size: {item.size}</p>
                      <p className="mt-1 text-sm">${item.price}</p>
                    </div>
                    <div className="flex flex-col items-end justify-between">
                      <button type="button" className="text-xs text-red-500" onClick={() => removeFromCart(i)}>
                        Remove
                      </button>
                      <div className="flex items-center gap-2 rounded-full border px-2 py-1">
                        <button type="button" onClick={() => updateQty(i, -1)}>
                          <Minus className="h-3 w-3" />
                        </button>
                        <span className="text-sm">{item.qty}</span>
                        <button type="button" onClick={() => updateQty(i, 1)}>
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-6 border-t pt-4">
                <p>Total: ${total}</p>
                <Button className="mt-2 w-full bg-black text-white" onClick={() => alert("Checkout flow is the next step to connect.")}>
                  Checkout
                </Button>
              </div>
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}
