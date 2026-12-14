import { useState, useEffect } from "react";
import axios from "axios";
import "./App.css";


function App() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const response = await axios.get(
          "http://localhost:4001/products"
        );

        setProducts(response.data.data);
      } catch (error) {
        setError(true);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, []);


  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:4001/products/${id}`);

    setProducts((prevProducts) =>
      prevProducts.filter((product) => product.id !== id)
    );
  };

  return (
    <div className="App">
      <div className="app-wrapper">
        <h1 className="app-title">Products</h1>
      </div>

      {loading
        ? (
          <p>Loading...</p>
        )
        : error
          ? (
            <p>Fetching Error...</p>
          )
          : (
            <div className="product-list">
              {products.map((product) => (
                <div className="product" key={product.id}>
                  <div className="product-preview">
                    <img
                      src={product.image}
                      alt={product.name}
                      width="350"
                      height="350"
                    />
                  </div>

                  <div className="product-detail">
                    <h1>Product name: {product.name}</h1>
                    <h2>Product price: {product.price} Baht</h2>
                    <p>Product description: {product.description}</p>
                  </div>

                  <button
                    className="delete-button"
                    onClick={() => handleDelete(product.id)}
                  >x</button>
                </div>
              ))}
            </div>
          )
      }
    </div >
  );
}

export default App;
