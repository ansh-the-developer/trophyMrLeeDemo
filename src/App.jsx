/* eslint-disable no-unused-vars */
import React, { useState, createContext, useContext, useMemo } from "react";

// --- DUMMY DATA ---
const productsData = [
  {
    id: 1,
    name: "Golden Victory Cup",
    price: 150.0,
    category: "Sports Trophies",
    material: "Metal",
    size: "Large",
    imageUrl: "https://placehold.co/600x600/f5b50a/ffffff?text=Golden+Cup",
    gallery: [
      "https://placehold.co/600x600/f5b50a/ffffff?text=Golden+Cup",
      "https://placehold.co/600x600/f5b50a/ffffff?text=Side+View",
      "https://placehold.co/600x600/f5b50a/ffffff?text=Engraving",
    ],
    description:
      "A magnificent golden cup to celebrate the pinnacle of achievement. Perfect for championship events and prestigious tournaments. Features intricate detailing and a solid marble base.",
  },
  {
    id: 2,
    name: "Crystal Excellence Award",
    price: 220.5,
    category: "Corporate Awards",
    material: "Crystal",
    size: "Medium",
    imageUrl: "https://placehold.co/600x600/e0e0e0/333333?text=Crystal+Award",
    gallery: [
      "https://placehold.co/600x600/e0e0e0/333333?text=Crystal+Award",
      "https://placehold.co/600x600/e0e0e0/333333?text=Angle+View",
    ],
    description:
      "An elegant crystal award, symbolizing clarity, vision, and excellence. Ideal for recognizing top performers, key milestones, and corporate partners. Can be laser-engraved with your logo.",
  },
  {
    id: 3,
    name: "Academic Star Trophy",
    price: 85.0,
    category: "Academic Awards",
    material: "Acrylic",
    size: "Small",
    imageUrl: "https://placehold.co/600x600/4a90e2/ffffff?text=Academic+Star",
    gallery: ["https://placehold.co/600x600/4a90e2/ffffff?text=Academic+Star"],
    description:
      "Recognize scholastic brilliance with this vibrant star-themed trophy. A great way to award students for academic achievements, science fairs, and spelling bees.",
  },
  {
    id: 4,
    name: "Custom Engraved Plaque",
    price: 125.0,
    category: "Custom Trophies",
    material: "Wood",
    size: "Medium",
    imageUrl: "https://placehold.co/600x600/8b572a/ffffff?text=Wood+Plaque",
    gallery: ["https://placehold.co/600x600/8b572a/ffffff?text=Wood+Plaque"],
    description:
      "A timeless wooden plaque that can be fully customized with your text and logo. Perfect for years of service awards, dedications, and special recognitions.",
  },
  {
    id: 5,
    name: "Silver Soccer Champion",
    price: 135.75,
    category: "Sports Trophies",
    material: "Metal",
    size: "Medium",
    imageUrl: "https://placehold.co/600x600/c0c0c0/333333?text=Soccer+Trophy",
    gallery: ["https://placehold.co/600x600/c0c0c0/333333?text=Soccer+Trophy"],
    description:
      "Celebrate your soccer champions with this dynamic silver trophy. Features a detailed soccer ball and a figure in a classic kicking pose.",
  },
  {
    id: 6,
    name: "Leadership Crystal Globe",
    price: 250.0,
    category: "Corporate Awards",
    material: "Crystal",
    size: "Large",
    imageUrl: "https://placehold.co/600x600/d1e7ff/333333?text=Crystal+Globe",
    gallery: ["https://placehold.co/600x600/d1e7ff/333333?text=Crystal+Globe"],
    description:
      "A stunning crystal globe award for visionary leaders and global achievements. Rests on a polished crystal base, ready for your custom engraving.",
  },
  {
    id: 7,
    name: "Valedictorian Medal",
    price: 45.5,
    category: "Academic Awards",
    material: "Metal",
    size: "Small",
    imageUrl: "https://placehold.co/600x600/ffd700/333333?text=Gold+Medal",
    gallery: ["https://placehold.co/600x600/ffd700/333333?text=Gold+Medal"],
    description:
      "A classic gold-plated medal to honor the top student. Comes with a customizable ribbon in your school's colors. A symbol of dedication and academic excellence.",
  },
  {
    id: 8,
    name: "Personalized Glass Trophy",
    price: 180.0,
    category: "Custom Trophies",
    material: "Glass",
    size: "Medium",
    imageUrl: "https://placehold.co/600x600/add8e6/333333?text=Glass+Trophy",
    gallery: ["https://placehold.co/600x600/add8e6/333333?text=Glass+Trophy"],
    description:
      "A modern and sleek glass trophy that can be personalized with sandblasted text and logos. Its unique shape makes it a standout piece for any occasion.",
  },
];

const categoryImages = {
  "Corporate Awards":
    "https://www.edco.com/images/thumbs/0049790_team-excellence-crystal-award_600.jpeg",
  "Sports Trophies":
    "https://www.edco.com/images/thumbs/0051703_custom-acrylic-baseball-trophy_600.jpeg",
  "Academic Awards":
    "https://www.edco.com/images/thumbs/0047067_perpetual-goal-buster-award_600.jpeg",
  "Custom Trophies":
    "https://www.edco.com/images/thumbs/0047199_majestic-eagle-crystal-award_600.jpeg",
};

const dummyOrders = [
  {
    id: "ORD-123",
    product: "Golden Victory Cup",
    date: "2024-08-15",
    status: "Shipped",
  },
  {
    id: "ORD-124",
    product: "Leadership Crystal Globe",
    date: "2024-08-18",
    status: "Processing",
  },
  {
    id: "ORD-125",
    product: "Custom Engraved Plaque",
    date: "2024-08-22",
    status: "Delivered",
  },
];

const categories = [
  "Corporate Awards",
  "Sports Trophies",
  "Academic Awards",
  "Custom Trophies",
];
const materials = ["Metal", "Crystal", "Acrylic", "Wood", "Glass"];
const sizes = ["Small", "Medium", "Large"];

// --- CONTEXT for state management ---
const AppContext = createContext();

// --- Main App Component ---
export default function App() {
  const [currentPage, setCurrentPage] = useState("home");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [orderConfirmation, setOrderConfirmation] = useState(false);

  const navigateTo = (page, product = null) => {
    setCurrentPage(page);
    setSelectedProduct(product);
    window.scrollTo(0, 0);
  };

  const addToCart = (product, quantity = 1) => {
    setCart((prevCart) => {
      const existingItem = prevCart.find(
        (item) => item.product.id === product.id
      );
      if (existingItem) {
        return prevCart.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prevCart, { product, quantity }];
    });
  };

  const updateCartQuantity = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeFromCart(productId);
    } else {
      setCart(
        cart.map((item) =>
          item.product.id === productId
            ? { ...item, quantity: newQuantity }
            : item
        )
      );
    }
  };

  const removeFromCart = (productId) => {
    setCart(cart.filter((item) => item.product.id !== productId));
  };

  const openBuyNowModal = (product) => {
    setSelectedProduct(product);
    setIsModalOpen(true);
  };

  const closeBuyNowModal = () => {
    setIsModalOpen(false);
    setOrderConfirmation(false);
  };

  const handleOrderSubmit = (e) => {
    e.preventDefault();
    setOrderConfirmation(true);
    setTimeout(() => {
      closeBuyNowModal();
    }, 3000);
  };

  const cartTotal = cart
    .reduce((total, item) => total + item.product.price * item.quantity, 0)
    .toFixed(2);
  const cartItemCount = cart.reduce((count, item) => count + item.quantity, 0);

  const contextValue = {
    navigateTo,
    cart,
    addToCart,
    updateCartQuantity,
    removeFromCart,
    openBuyNowModal,
    cartTotal,
    cartItemCount,
  };

  const renderPage = () => {
    switch (currentPage) {
      case "home":
        return <HomePage />;
      case "shop":
        return <ShopPage />;
      case "productDetail":
        return <ProductDetailPage product={selectedProduct} />;
      case "cart":
        return <CartPage />;
      // case "orders":
      //   return <OrdersPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AppContext.Provider value={contextValue}>
      <div className="bg-gray-50 font-sans text-gray-800">
        <Header />
        <main className="min-h-screen pt-20">{renderPage()}</main>
        {isModalOpen && (
          <BuyNowModal
            product={selectedProduct}
            onClose={closeBuyNowModal}
            onSubmit={handleOrderSubmit}
            confirmation={orderConfirmation}
          />
        )}
        <Footer />
      </div>
    </AppContext.Provider>
  );
}

// --- Components ---

function Header() {
  const { navigateTo, cartItemCount } = useContext(AppContext);
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  return (
    <header className="bg-white shadow-lg fixed w-full top-0 z-50">
      <nav className="container mx-auto px-6 py-4 flex justify-between items-center">
        <div
          className="text-2xl font-bold text-gray-800 cursor-pointer transition-colors duration-300 hover:text-yellow-600"
          onClick={() => navigateTo("home")}
        >
          🏆 Trophy Deluxe
        </div>
        <div className="hidden lg:flex items-center space-x-8">
          <a
            onClick={() => navigateTo("home")}
            className="text-gray-600 hover:text-yellow-600 transition duration-300 cursor-pointer font-medium"
          >
            Home
          </a>
          <a
            onClick={() => navigateTo("shop")}
            className="text-gray-600 hover:text-yellow-600 transition duration-300 cursor-pointer font-medium"
          >
            Shop
          </a>
          {/* <a
            onClick={() => navigateTo("orders")}
            className="text-gray-600 hover:text-yellow-600 transition duration-300 cursor-pointer font-medium"
          >
            My Orders
          </a> */}
        </div>
        {/* <div className="flex items-center space-x-4">
          <a
            onClick={() => navigateTo("cart")}
            className="relative text-gray-600 hover:text-yellow-600 transition duration-300 cursor-pointer"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
              />
            </svg>
            {cartItemCount > 0 && (
              <span className="absolute -top-2 -right-2 bg-yellow-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce-custom">
                {cartItemCount}
              </span>
            )}
          </a>
          <button
            className="lg:hidden text-gray-600 hover:text-yellow-600 transition-colors duration-300"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-6 w-6"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16m-7 6h7"
              />
            </svg>
          </button>
        </div> */}
      </nav>
      {isMenuOpen && (
        <div className="lg:hidden bg-white py-4 px-6 space-y-4 shadow-inner">
          <a
            onClick={() => {
              navigateTo("home");
              setIsMenuOpen(false);
            }}
            className="block text-gray-600 hover:text-yellow-600 cursor-pointer transition-colors duration-300"
          >
            Home
          </a>
          <a
            onClick={() => {
              navigateTo("shop");
              setIsMenuOpen(false);
            }}
            className="block text-gray-600 hover:text-yellow-600 cursor-pointer transition-colors duration-300"
          >
            Shop
          </a>
          <a
            onClick={() => {
              navigateTo("orders");
              setIsMenuOpen(false);
            }}
            className="block text-gray-600 hover:text-yellow-600 cursor-pointer transition-colors duration-300"
          >
            My Orders
          </a>
        </div>
      )}
    </header>
  );
}

function HomePage() {
  const { navigateTo } = useContext(AppContext);
  return (
    <div>
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-yellow-50 to-amber-100 py-20 md:py-32">
        <div className="container mx-auto px-6 text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-gray-800 mb-4">
            Celebrate Every Victory
          </h1>
          <p className="text-lg md:text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Find the perfect award to honor excellence, achievement, and
            dedication. High-quality trophies for every occasion.
          </p>
          <div className="flex flex-col sm:flex-row justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => navigateTo("shop")}
              className="bg-yellow-500 text-white font-bold py-3 px-8 rounded-full hover:bg-yellow-600 transition-all duration-300 shadow-lg transform hover:scale-105"
            >
              Shop Now
            </button>
            {/* <button className="bg-white text-yellow-600 font-bold py-3 px-8 rounded-full hover:bg-gray-100 transition-all duration-300 border border-yellow-500 shadow-lg transform hover:scale-105">
              Customize Your Trophy
            </button> */}
          </div>
        </div>
      </section>

      {/* Featured Categories */}
      <section className="py-16">
        <div className="container mx-auto px-6">
          <h2 className="text-3xl font-bold text-center mb-10">
            Featured Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            {categories.map((category) => (
              <div
                key={category}
                className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-2 transition-all duration-300 cursor-pointer"
                onClick={() => navigateTo("shop")}
              >
                <div className="w-full h-48 flex items-center justify-center bg-gray-100">
                  <img
                    src={categoryImages[category]}
                    alt={category}
                    className="max-h-full max-w-full object-contain"
                  />
                </div>

                <div className="p-6">
                  <h3 className="font-bold text-xl">{category}</h3>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

function ShopPage() {
  const [filters, setFilters] = useState({
    price: "",
    category: "All",
    material: "All",
    size: "All",
  });
  const [sort, setSort] = useState("newest");

  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters((prev) => ({ ...prev, [name]: value }));
  };

  const filteredAndSortedProducts = useMemo(() => {
    let result = [...productsData];

    // Filtering
    if (filters.category !== "All") {
      result = result.filter((p) => p.category === filters.category);
    }
    if (filters.material !== "All") {
      result = result.filter((p) => p.material === filters.material);
    }
    if (filters.size !== "All") {
      result = result.filter((p) => p.size === filters.size);
    }
    if (filters.price) {
      const maxPrice = Number(filters.price);
      result = result.filter((p) => p.price <= maxPrice);
    }

    // Sorting
    switch (sort) {
      case "price-asc":
        result.sort((a, b) => a.price - b.price);
        break;
      case "price-desc":
        result.sort((a, b) => b.price - a.price);
        break;
      case "newest":
      default:
        // Assuming IDs are incremental
        result.sort((a, b) => b.id - a.id);
        break;
    }

    return result;
  }, [filters, sort]);

  return (
    <div className="container mx-auto px-6 py-8">
      <h1 className="text-4xl font-bold mb-8 text-center lg:text-left">
        Our Trophies
      </h1>
      <div className="flex flex-col lg:flex-row gap-8">
        {/* Filters */}
        <aside className="w-full lg:w-1/4">
          <div className="bg-white p-6 rounded-xl shadow-md">
            <h3 className="font-bold text-xl mb-4 text-center">Filters</h3>
            {/* Category */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Category
              </label>
              <select
                name="category"
                value={filters.category}
                onChange={handleFilterChange}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
              >
                <option>All</option>
                {categories.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            {/* Material */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Material
              </label>
              <select
                name="material"
                value={filters.material}
                onChange={handleFilterChange}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
              >
                <option>All</option>
                {materials.map((m) => (
                  <option key={m} value={m}>
                    {m}
                  </option>
                ))}
              </select>
            </div>
            {/* Size */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Size
              </label>
              <select
                name="size"
                value={filters.size}
                onChange={handleFilterChange}
                className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
              >
                <option>All</option>
                {sizes.map((s) => (
                  <option key={s} value={s}>
                    {s}
                  </option>
                ))}
              </select>
            </div>
            {/* Price */}
            <div className="mb-4">
              <label className="block text-gray-700 font-semibold mb-2">
                Max Price: ${filters.price || 300}
              </label>
              <input
                type="range"
                name="price"
                min="50"
                max="300"
                step="10"
                value={filters.price}
                onChange={handleFilterChange}
                className="w-full accent-yellow-500"
              />
            </div>
          </div>
        </aside>
        {/* Product Grid */}
        <main className="w-full lg:w-3/4">
          <div className="flex flex-col sm:flex-row justify-between items-center mb-6 space-y-4 sm:space-y-0">
            <p className="text-gray-600">
              {filteredAndSortedProducts.length} Products Found
            </p>
            <div className="flex items-center space-x-2">
              <span className="text-gray-700">Sort by:</span>
              <select
                value={sort}
                onChange={(e) => setSort(e.target.value)}
                className="p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
              >
                <option value="newest">Newest</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
            {filteredAndSortedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
      </div>
    </div>
  );
}

function ProductCard({ product }) {
  const appContext = useContext(AppContext);
  return (
    <div
      className="bg-white rounded-xl shadow-lg overflow-hidden group cursor-pointer transform hover:scale-105 transition-all duration-300"
      onClick={() => appContext.navigateTo("productDetail", product)}
    >
      <div className="relative overflow-hidden">
        <img
          src={product.imageUrl}
          alt={product.name}
          className="w-full h-64 object-cover group-hover:scale-110 transition-transform duration-300"
        />
        <div className="absolute inset-0 bg-black bg-opacity-10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      <div className="p-6">
        <h3 className="font-bold text-lg mb-2 truncate">{product.name}</h3>
        <p className="text-gray-600 text-lg font-semibold">
          ${product.price.toFixed(2)}
        </p>
      </div>
    </div>
  );
}

function ProductDetailPage({ product }) {
  const { addToCart, openBuyNowModal } = useContext(AppContext);
  const [mainImage, setMainImage] = useState(product.gallery[0]);

  return (
    <div className="container mx-auto px-6 py-12">
      <div className="bg-white p-8 rounded-xl shadow-lg flex flex-col md:flex-row gap-12">
        {/* Image Gallery */}
        <div className="w-full md:w-1/2">
          <img
            src={mainImage}
            alt={product.name}
            className="w-full h-auto object-cover rounded-xl mb-4 shadow-md"
          />
          <div className="flex space-x-2 overflow-x-auto">
            {product.gallery.map((img, index) => (
              <img
                key={index}
                src={img}
                alt={`${product.name} view ${index + 1}`}
                className={`w-24 h-24 object-cover rounded-lg cursor-pointer border-2 transition-all duration-200 ${mainImage === img
                  ? "border-yellow-500 scale-105 shadow-md"
                  : "border-gray-200"
                  }`}
                onClick={() => setMainImage(img)}
              />
            ))}
          </div>
        </div>

        {/* Product Info */}
        <div className="w-full md:w-1/2">
          <h1 className="text-4xl font-bold mb-4">{product.name}</h1>
          <p className="text-3xl text-yellow-600 font-semibold mb-6">
            ${product.price.toFixed(2)}
          </p>
          <p className="text-gray-600 leading-relaxed mb-6">
            {product.description}
          </p>
          <div className="flex flex-wrap items-center gap-4 mb-8">
            <div className="flex items-center space-x-2">
              <span className="font-semibold">Category:</span>
              <span className="bg-gray-100 text-gray-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                {product.category}
              </span>
            </div>
            <div className="flex items-center space-x-2">
              <span className="font-semibold">Material:</span>
              <span className="bg-gray-100 text-gray-800 text-sm font-medium px-2.5 py-0.5 rounded-full">
                {product.material}
              </span>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:space-x-4">
            <button
              onClick={() => addToCart(product)}
              className="flex-1 bg-yellow-500 text-white font-bold py-3 px-6 rounded-lg hover:bg-yellow-600 transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
              Pay Now
            </button>
            <button
              onClick={() => openBuyNowModal(product)}
              className="flex-1 bg-gray-800 text-white font-bold py-3 px-6 rounded-lg hover:bg-black transition-colors duration-300 shadow-lg transform hover:scale-105"
            >
              Send Customization
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

function CartPage() {
  const { navigateTo, cart, updateCartQuantity, removeFromCart, cartTotal } =
    useContext(AppContext);

  if (cart.length === 0) {
    return (
      <div className="container mx-auto px-6 py-12 text-center">
        <h1 className="text-4xl font-bold mb-4">Your Cart is Empty</h1>
        <p className="text-gray-600 mb-8">
          Looks like you haven't added any trophies yet.
        </p>
        <button
          onClick={() => navigateTo("shop")}
          className="bg-yellow-500 text-white font-bold py-3 px-8 rounded-full hover:bg-yellow-600 transition-colors duration-300"
        >
          Start Shopping
        </button>
      </div>
    );
  }

  return (
    <div className="container mx-auto px-6 py-12">
      <h1 className="text-4xl font-bold mb-8">Your Shopping Cart</h1>
      <div className="bg-white p-8 rounded-xl shadow-lg">
        {cart.map((item) => (
          <div
            key={item.product.id}
            className="flex flex-col sm:flex-row items-center justify-between py-6 border-b border-gray-200 last:border-b-0"
          >
            <div className="flex items-center mb-4 sm:mb-0 w-full sm:w-auto">
              <img
                src={item.product.imageUrl}
                alt={item.product.name}
                className="w-24 h-24 object-cover rounded-lg mr-6 shadow-sm"
              />
              <div>
                <h3 className="font-bold text-lg">{item.product.name}</h3>
                <p className="text-gray-600">
                  ${item.product.price.toFixed(2)}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between w-full sm:w-auto space-x-6">
              <div className="flex items-center border border-gray-300 rounded-lg overflow-hidden">
                <button
                  onClick={() =>
                    updateCartQuantity(item.product.id, item.quantity - 1)
                  }
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                >
                  -
                </button>
                <span className="px-4 py-1 border-x border-gray-300 font-medium text-gray-800">
                  {item.quantity}
                </span>
                <button
                  onClick={() =>
                    updateCartQuantity(item.product.id, item.quantity + 1)
                  }
                  className="px-3 py-1 bg-gray-100 hover:bg-gray-200 transition-colors duration-200"
                >
                  +
                </button>
              </div>
              <p className="font-bold w-24 text-right">
                ${(item.product.price * item.quantity).toFixed(2)}
              </p>
              <button
                onClick={() => removeFromCart(item.product.id)}
                className="text-red-500 hover:text-red-700 transition-colors duration-300"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>
        ))}
        <div className="mt-8 flex justify-end">
          <div className="w-full md:w-1/3 p-6 bg-gray-100 rounded-xl shadow-inner">
            <h3 className="text-xl font-bold mb-4">Cart Total</h3>
            <div className="flex justify-between mb-2">
              <span>Subtotal</span>
              <span>${cartTotal}</span>
            </div>
            <div className="flex justify-between mb-4">
              <span>Shipping</span>
              <span className="text-green-600 font-semibold">FREE</span>
            </div>
            <div className="flex justify-between font-bold text-lg border-t border-gray-300 pt-4 mt-4">
              <span>Total</span>
              <span>${cartTotal}</span>
            </div>
            <button className="w-full mt-6 bg-yellow-500 text-white font-bold py-3 rounded-lg hover:bg-yellow-600 transition-colors duration-300 shadow-md">
              Proceed to Checkout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

// function OrdersPage() {
//   return (
//     <div className="container mx-auto px-6 py-12">
//       <h1 className="text-4xl font-bold mb-8">My Orders</h1>
//       <div className="bg-white p-4 md:p-8 rounded-xl shadow-lg">
//         <div className="overflow-x-auto">
//           <table className="w-full text-left">
//             <thead className="border-b-2 border-gray-300">
//               <tr>
//                 <th className="p-4 text-sm md:text-base">Order ID</th>
//                 <th className="p-4 text-sm md:text-base">Product</th>
//                 <th className="p-4 text-sm md:text-base">Date</th>
//                 <th className="p-4 text-sm md:text-base">Status</th>
//               </tr>
//             </thead>
//             <tbody>
//               {dummyOrders.map((order) => (
//                 <tr
//                   key={order.id}
//                   className="border-b border-gray-100 last:border-b-0"
//                 >
//                   <td className="p-4 font-mono text-sm">{order.id}</td>
//                   <td className="p-4">{order.product}</td>
//                   <td className="p-4">{order.date}</td>
//                   <td className="p-4">
//                     <span
//                       className={`px-3 py-1 rounded-full text-xs font-semibold ${order.status === "Shipped"
//                         ? "bg-blue-100 text-blue-800"
//                         : order.status === "Processing"
//                           ? "bg-yellow-100 text-yellow-800"
//                           : "bg-green-100 text-green-800"
//                         }`}
//                     >
//                       {order.status}
//                     </span>
//                   </td>
//                 </tr>
//               ))}
//             </tbody>
//           </table>
//         </div>
//       </div>
//     </div>
//   );
// }

function BuyNowModal({ product, onClose, onSubmit, confirmation }) {
  if (!product) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-2xl w-full max-w-lg transform transition-all duration-300 ease-out">
        {confirmation ? (
          <div className="p-10 text-center">
            <svg
              className="w-16 h-16 mx-auto text-green-500 mb-4 animate-scale-in"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
              ></path>
            </svg>
            <h2 className="text-2xl font-bold mb-2">Request Sent!</h2>
            <p className="text-gray-600">
              Thank you for your customization request. We'll be in touch
              shortly.
            </p>
          </div>
        ) : (
          <>
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h2 className="text-2xl font-bold">
                Customization for: {product.name}
              </h2>
              <button
                onClick={onClose}
                className="text-gray-400 hover:text-gray-600 transition-colors duration-200"
              >
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
            <form onSubmit={onSubmit} className="p-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  placeholder="Trophy Name (optional)"
                  className="p-3 border border-gray-300 rounded-lg w-full col-span-1 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
                />
                <input
                  type="text"
                  placeholder="Full Name"
                  required
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
                />
                <input
                  type="email"
                  placeholder="Email Address"
                  required
                  className="p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
                />
                <input
                  type="tel"
                  placeholder="Phone Number"
                  className="p-3 border border-gray-300 rounded-lg col-span-1 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
                />
                <textarea
                  placeholder="Shipping Address"
                  required
                  rows="3"
                  className="p-3 border border-gray-300 rounded-lg col-span-1 md:col-span-2 focus:outline-none focus:ring-2 focus:ring-yellow-500 transition-colors"
                ></textarea>
              </div>
              <div className="flex justify-end space-x-4 mt-6">
                <button
                  type="button"
                  onClick={onClose}
                  className="py-2 px-6 bg-gray-200 text-gray-800 rounded-lg hover:bg-gray-300 transition-colors duration-300"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="py-2 px-6 bg-yellow-500 text-white rounded-lg hover:bg-yellow-600 transition-colors duration-300"
                >
                  Send Request
                </button>
              </div>
            </form>
          </>
        )}
      </div>
    </div>
  );
}

function Footer() {
  return (
    <footer className="bg-gray-800 text-gray-300 py-8">
      <div className="container mx-auto px-6 text-center">
        <p>
          &copy; {new Date().getFullYear()} Trophy Deluxe. All Rights Reserved.
        </p>
        <div className="flex justify-center space-x-6 mt-4">
          <a
            href="#"
            className="hover:text-yellow-400 transition-colors duration-300"
          >
            Privacy Policy
          </a>
          <a
            href="#"
            className="hover:text-yellow-400 transition-colors duration-300"
          >
            Terms of Service
          </a>
          <a
            href="#"
            className="hover:text-yellow-400 transition-colors duration-300"
          >
            Contact Us
          </a>
        </div>
      </div>
    </footer>
  );
}
