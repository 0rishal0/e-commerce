import React ,{useState,useEffect}from "react";
import axios from "axios";

function Cart(){
    const [cart,setcart]=useState([]);
    const [loading,setloading]=useState(true);
    const [error, seterror]=useState(null);

    useEffect(()=>{
        const token=localStorage.getItem("access");
        if(!token){
            seterror("please login first");
            setloading(false);
            return
        }
        axios.get("http://127.0.0.1:8000/cart/",{
            headers:{
                Authorization:`Bearer ${token}`
            }

        })
        .then(response=>{
            setcart(response.data)
            setloading(false)
        })
        .catch (error=>{
            console.error("fetching error:",error);
            if (error.response?.status===401){
            seterror("authentication failed.please login")
            }else{
                seterror("failed to fetch cart data")
            }
            setloading(false)
        });
        
    },[]);
    
      const removeCart = (cartItemId) => {
    const token = localStorage.getItem("access");
    if (!token) {
      alert("Please login first");
      return;
    }

    axios
      .delete(`http://127.0.0.1:8000/removeitem/${cartItemId}/`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })
      .then(() => {
        alert("Item removed from cart");
        setcart(cart.filter((item) => item.id !== cartItemId));
      })
      .catch((error) => {
        console.error("Error removing item:", error);
        alert("Failed to remove item");
      });
  };


    const handleBuyNow = (productId) => {
  axios.post(`http://127.0.0.1:8000/buy/${productId}/`)
    .then(response => {
      if (response.data.url) {
        window.location.href = response.data.url;  // Redirect to Stripe checkout
      }
    })
    .catch(error => {
      console.error("Stripe checkout error:", error);
      alert("Unable to start checkout. Please try again.");
    });
};

    
    const getTotal=()=>{
        return cart.reduce((sum,item)=>{
            return sum + item.product.price*item.quantity;
        },0)
    };

    return(
        <div>
            <h2>cart</h2>
            {loading?(<p>loading</p>):error ?(<p style={{ color: "red" }}>{error}</p>):cart.length===0?(<p>cart is empty</p>):
            (<div>
               <ul>
                {cart.map(item=>(
                    <li key={item.id}
                      style={{
                  border: "1px solid #ccc",
                  borderRadius: "10px",
                  margin: "10px",
                  padding: "15px",
                  width: "220px",
                  textAlign: "center",
                  backgroundColor: "#f9f9f9",
                }}>
               
                    {item.product.image && (
               <img src={item.product.image} alt={item.product.name} width="100" height="100" style={{ marginRight: "10px" }} />
               )}       <div>
                        {item.product.name}x{item.quantity}=
                        {item.product.price*item.quantity}

                        </div>
                        <button onClick={()=>removeCart(item.id)}
                              
                  style={{
                    padding: "8px 12px",
                    backgroundColor: "#007bff",
                    color: "white",
                    border: "none",
                    borderRadius: "5px",
                    cursor: "pointer",
                  }}>remove</button>
                        <button onClick={() => handleBuyNow(item.product.id)}
                style={{
                marginLeft: "10px",
                backgroundColor: "green",
                color: "white",
                padding: "8px 12px",
                border: "none",
                borderRadius: "5px",
                }}
                >
                Buy Now
               </button>
                    </li>
                ))}
               </ul>
               <h2>total :{getTotal()}</h2>
            </div>
        )}
        </div>
    );
    

  
}
export default Cart;
