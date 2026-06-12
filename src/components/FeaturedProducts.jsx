import ProductCard from "./ProductCard";

function FeaturedProducts() {
  const allProducts = [
    {
      id: 1,
      title: "Wireless Headphones",
      price: 59.99,
      category: "Electronics",
      rating: 4.5,
      stock: 20,
      src: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e",
      description: "High quality wireless headphones with noise cancellation."
    },
    {
      id: 2,
      title: "Smart Watch",
      price: 89.99,
      category: "Electronics",
      rating: 4.3,
      stock: 15,
      src: "https://images.unsplash.com/photo-1523275335684-37898b6baf30",
      description: "Stylish smart watch with health tracking features."
    },
    {
      id: 3,
      title: "Gaming Mouse",
      price: 35.5,
      category: "Accessories",
      rating: 4.7,
      stock: 30,
      src: "https://images.unsplash.com/photo-1527814050087-3793815479db",
      description: "RGB gaming mouse with high precision sensor."
    },
    {
      id: 4,
      title: "Laptop Backpack",
      price: 42.0,
      category: "Bags",
      rating: 4.4,
      stock: 18,
      src: "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
      description: "Water resistant backpack for laptops and travel."
    },
    {
      id: 5,
      title: "Bluetooth Speaker",
      price: 49.99,
      category: "Electronics",
      rating: 4.6,
      stock: 25,
      src: "https://images.unsplash.com/photo-1589003077984-894e133dabab",
      description: "Portable Bluetooth speaker with deep bass sound."
    },
    {
      id: 6,
      title: "Running Shoes",
      price: 74.99,
      category: "Fashion",
      rating: 4.2,
      stock: 12,
      src: "https://images.unsplash.com/photo-1549298916-b41d501d3772",
      description: "Comfortable running shoes for daily workouts."
    },
  ];

  return (
    <section className="py-16 px-6 md:px-10 bg-gray-100">
      {/* Heading */}
      <div className="text-center mb-12">
        <h1 className="text-4xl font-bold text-gray-800">
          Featured Products
        </h1>
        <p className="text-gray-500 mt-3">
          Discover our latest trending products
        </p>
      </div>

      {/* Products Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 max-w-7xl justify-center items-center">
        {allProducts.map((product) => (
          <ProductCard
            key={product.id}
            prod={product}
          />
        ))}
      </div>

      {/* View All Products Button */}
      <div className="flex justify-center mt-12">
        <button 
          onClick={() => window.location.href = '/view-all-products'}
          className="bg-black text-white px-10 py-4 rounded-xl hover:bg-gray-800 transition-all duration-300 text-lg font-medium"
        >
          View All Products
        </button>
      </div>
    </section>
  );
}

export default FeaturedProducts;