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
      axios.post(`http://127.0.0.1:8000/buy/${productId}/`,{},
    {
      headers: {
        Authorization: `Bearer ${localStorage.getItem("access")}`,
     },
    }
  )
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

    const handleBuyAll=()=>{
      axios.post(`http://127.0.0.1:8000/buy/buy-all/`,{},
        {
          headers:{
            Authorization: `Bearer ${localStorage.getItem("access")}`,
          },
          }
        )

      .then(response=>{
        if(response.data.url){
          window.location.href=response.data.url;
        }
      })
      .catch(error=>{
        console.log("stripe checkout error",error);
        alert("Error:"+ (error.response?.data?.error || "unable to start checkout"));
      });
    }
    
    const getTotal=()=>{
        return cart.reduce((sum,item)=>{
            return sum + item.product.price*item.quantity;
        },0)
    };

    return(
        <div>
            
            {loading?(<p>loading</p>):error ?(<p style={{ color: "red" }}>{error}</p>):cart.length===0?(<p>cart is empty</p>):
            (<div>
               <ul>
                {cart.map(item=>(
                    <li key={item.id}
                      style={{
                  listStyle:"none",      
                  border: " solid",borderColor:"white",
                  borderRadius: "10px",
                  boxShadow:"0px 0px 15px 2px",
          
                  margin: "20px auto",
                  marginTop: "100px",
                  width: "500px",
                  padding: "15px",
                  width: "500px",
                  textAlign: "center",
                  alignItems:"center",
                  justifyContent:"space-around",
                  backgroundColor: "#FDFAED",
                }}>
               
                    {item.product.image && (
               <img src={item.product.image} alt={item.product.name} width="100" height="100" style={{ marginRight: "10px" }} />
               )}       <div style={{padding:"5px"}}>
                        {item.product.name} x {item.quantity}=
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
               <div style={{width:"1600px",marginLeft:"40px",padding:"20px",margin:"40px auto",background:"#FDFAED",display:"flex",justifyContent:"space-between",alignItems:"center",marginTop:"40px",borderRadius:"8px",gap:"20px",border:"1px solid"}}>
               <span style={{fontSize:"26px",fontWeight:"bold"}}>total :{getTotal()}</span>
               <button style={{padding:"5px 12px",
                background:"green",
                border:"none",
                color:"white",borderRadius:"6px",
                cursor:"pointer",
                width:"80px",
                height:"30px"}}
                onClick={handleBuyAll}>
                Buy all
               </button>
               </div>
            </div>
        )}
        </div>
    );

  
}
export default Cart;
