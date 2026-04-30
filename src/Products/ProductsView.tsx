
import { useEffect, useState } from "react";
import { authFetchWithRefresh } from "../api";
import { USER_SERVICE_URLS } from "../Utils/urls";

interface Product {
  productId: string;
  name: string;
  description?: string;
  price: number;
  stock?: number;
}

function ProductsView() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    async function loadProducts() {
      setLoading(true);
      setError(false);
      try {
        const response = await authFetchWithRefresh(USER_SERVICE_URLS.PRODUCTS.GET_ALL);

        if (!response.ok) {
          setError(true);
          return;
        }

        const data = await response.json();
        setProducts(data);
      } catch (err) {
        console.error("Error fetching products:", err);
        setError(true);
      } finally {
        setLoading(false);
      }
    }

    loadProducts();
  }, []);

  if (loading) {
    return <div className="nav-link">Loading products...</div>;
  }

  if (error) {
    return <div className="nav-link text-danger">Error loading products</div>;
  }

  return (
    <>
      <div className="p-3">
        <h2>Products</h2>
        {products.length === 0 ? (
          <p>No products available.</p>
        ) : (
          <div className="row">
            {products.map((product) => (
              <div key={product.productId} className="col-md-4 mb-3">
                <div className="card">
                  <div className="card-body">
                    <h5 className="card-title">{product.name}</h5>
                    <p className="card-text">{product.description || "No description"}</p>
                    <p className="card-text"><strong>${product.price.toFixed(2)}</strong></p>
                    {product.stock !== undefined && (
                      <p className="card-text"><small className="text-muted">Stock: {product.stock}</small></p>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}

export default ProductsView;