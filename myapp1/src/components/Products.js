
import React,{useState,useEffect} from "react";
import axios from "axios";

function Products(){
    const [product,setproduct]=useState([]);
    const [loading, setloading] = useState(true);
    const [error, seterror] = useState(null);


    useEffect(()=>{
        axios.get("http://127.0.0.1:8000/products/")
        .then(Response=>{
            setproduct(Response.data);
            setloading(false);
        })
        .catch (error=>{
            console.error("fetching error:",error);
            seterror("failed to fetch products");
            setloading(false);
        });
    },[]);

    const addTOcart = (productId) => {
        const token = localStorage.getItem("token");
        
        if (!token) {
            alert("Please login first");
            return;
        }

        axios.post("http://127.0.0.1:8000/cart/", {
            product_id: productId,
            quantity: 1
        }, {
            headers: {
                'Authorization': `Bearer ${token}`
            }
        })
        .then(response => {
            console.log("Added to cart:", response.data);
            alert("Product added to cart!");
        })
        .catch(error => {
            console.error("Error adding to cart:", error);
            if (error.response?.status === 401) {
                alert("Please login first");
            } else {
                alert("Failed to add to cart");
            }
        });
    };


return(
        <div>
         {loading ? (
  <p>Loading...</p>
) : error ? (
  <p style={{color: "red"}}>{error}</p>
) : product.length === 0 ? (
  <p>No products found</p>
) : (
  <ul>
    {product.map(item => (
       <div key={item.id} style={{ border: "1px solid #ccc", padding: "10px", margin: "10px" }}>
    {/* ✅ Show product image */}
    {item.image && (
      <img src={item.image} alt={item.name} width="150" height="150" style={{ objectFit: "cover" }} />
    )}
        <h2>{item.name} </h2>
        <p>{item.description}</p>
        <p>price:{item.price}</p>
        <button onClick={() => addTOcart(item.id)}>add to cart</button>
      </div>
    ))}
  </ul>
)}
</div>
 );

  

}
export default Products;