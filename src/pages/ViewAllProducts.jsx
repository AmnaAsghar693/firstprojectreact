import ProductCard from "../components/ProductCard";

function ViewAllProducts() {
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
    {
      id: 7,
      title: "DSLR Camera",
      price: 499.99,
      category: "Photography",
      rating: 4.8,
      stock: 8,
      src: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32",
      description: "Professional DSLR camera with 4K video recording."
    },
    {
      id: 8,
      title: "Office Chair",
      price: 129.99,
      category: "Furniture",
      rating: 4.5,
      stock: 10,
      src: "https://images.unsplash.com/photo-1505693416388-ac5ce068fe85",
      description: "Ergonomic office chair for maximum comfort."
    }
  ];

  return (
    <section className="min-h-screen py-20 px-6 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        
        {/* Header */}
        <div className="text-center mb-20">
          <h1 className="text-5xl font-bold text-gray-900 mb-4">All Products</h1>
          <p className="text-gray-600 text-xl max-w-2xl mx-auto">
            Browse our complete collection of premium products
          </p>
        </div>

        {/* Products Grid - Sirf 3 Products per Row */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-12">
          {allProducts.map((product) => (
            <ProductCard
              key={product.id}
              prod={product}
            />
          ))}
        </div>

        <div className="text-center mt-20 text-gray-500">
          Showing {allProducts.length} premium products
        </div>
      </div>
    </section>
  );
}

export default ViewAllProducts;