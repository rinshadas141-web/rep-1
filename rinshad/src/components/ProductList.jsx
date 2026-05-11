import ProductCard from "./ProductCard";

function ProductList({ products }) {
  return (
    <div className="product-grid">
      {products.length === 0 ? (
        <div className="no-products">
          <h2>No products found</h2>
          <p>Try adjusting your search or category filter.</p>
        </div>
      ) : (
        products.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
          />
        ))
      )}
    </div>
  );
}

export default ProductList;