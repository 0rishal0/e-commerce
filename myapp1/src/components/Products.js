import React, { useState, useEffect } from "react";
import axios from "axios";

function Products() {
  const [products, setProducts] = useState([]);
  const [loading, setloading] = useState(true);
  const [error, seterror] = useState(null);
  const [nextPage, setNextPage] = useState(null);
  const [prevPage, setPrevPage] = useState(null);

  // ✅ Fetch products (default or paginated URLs)
  const fetchProducts = (url = "http://127.0.0.1:8000/products/") => {
    setloading(true);
    axios
      .get(url)
      .then((response) => {
        setProducts(response.data.results);
        setNextPage(response.data.next);
        setPrevPage(response.data.previous);
        setloading(false);
      })
      .catch((error) => {
        console.error("Fetching error:", error);
        seterror("Failed to fetch products");
        setloading(false);
      });
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // ✅ Add to cart
  const addTOcart = (productId) => {
    const token = localStorage.getItem("access");

    if (!token) {
      alert("Please login first");
      return;
    }

    axios
      .post(
        "http://127.0.0.1:8000/cart/",
        { product_id: productId, quantity: 1 },
        {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      )
      .then((response) => {
        alert("Product added to cart!");
      })
      .catch((error) => {
        console.error("Error adding to cart:", error);
        alert("Failed to add to cart");
      });
  };

  const handleBuyNow = (productId) => {
    const token = localStorage.getItem("access");

  if (!token) {
    alert("Please login first");
    return;
  }

  axios.post(
    `http://127.0.0.1:8000/buy/${productId}/`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`,
      },
    }
  )
  .then(response => {
    if (response.data.url) {
      window.location.href = response.data.url;
    }
  })
  .catch(error => {
    console.error("Stripe checkout error:", error);
    alert("Unable to checkout. Please login again.");
  });
};



  return (
    <div style={{ padding: "20px" }}>

      {loading ? (
        <p>Loading...</p>
      ) : error ? (
        <p style={{ color: "red" }}>{error}</p>
      ) : products.length === 0 ? (
        <p>No products found</p>
      ) : (
        <>
          <ul style={{ display: "flex", flexWrap: "wrap", listStyle: "none", padding: 0 }}>
            {products.map((item) => (
              <li
                key={item.id}
                style={{
                  border: "1px solid",bordercolor:"white",
                  boxShadow:"0px 0px 12px 2px",
                  borderRadius: "10px",
                  margin: "10px",
                  marginLeft:"140px",
                  padding: "15px",
                  width: "240px",
                  textAlign: "center",
                  backgroundColor: "#FDFAED",
                  marginTop:"50px"
                }}
              >
                {item.image && (
                  <img
                    src={item.image}
                    alt={item.name}
                    width="150"
                    height="150"
                    style={{ objectFit: "cover", borderRadius: "8px" }}
                  />
                )}
                <h3>{item.name}</h3>
                <p>{item.description}</p>
                <p>
                  <strong>Price:</strong> ₹{item.price}
                </p>
                <button
                  onClick={() => addTOcart(item.id)}
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}
                >
                  Add to Cart
                </button>
                <button
                onClick={() => handleBuyNow(item.id)}
                style={{
                marginLeft: "10px",
                backgroundColor: "green",
                color: "white",
                padding: "8px 12px",
                marginTop:"50px",
                border: "none",
                borderRadius: "5px",
                }}
                >
                Buy Now
               </button>

              </li>
              
            ))}
          </ul>

          {/* ✅ Pagination Controls */}
          <div style={{ marginTop: "20px", textAlign: "center" }}>
            <button
              onClick={() => fetchProducts(prevPage)}
              disabled={!prevPage}
              style={{
                padding: "8px 12px",
                marginRight: "10px",
                backgroundColor: prevPage ? "#007bff" : "#ccc",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Previous
            </button>

            <button
              onClick={() => fetchProducts(nextPage)}
              disabled={!nextPage}
              style={{
                padding: "8px 12px",
                backgroundColor: nextPage ? "#007bff" : "#ccc",
                color: "white",
                border: "none",
                borderRadius: "5px",
              }}
            >
              Next
            </button>
          </div>
        </>
      )}
    </div>
  );
}

export default Products;
