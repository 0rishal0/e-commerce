import React,{useState,useEffect} from "react";
import axios from "axios";


function Home(){



  const [data, setData] = useState(null);      
  const [loading, setLoading] = useState(true); 
  const [error, setError] = useState(null);     

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/");
        console.log("API response:", response.data);
        setData(response.data);
        setError(null);
      } catch (err) {
        console.error("Error fetching API:", err);
        setError("Failed to fetch data");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p style={{ color: "red" }}>{error}</p>;

  return (
    <div>
      {data && data.message ? <p>{data.message}</p> : <p>No message found</p>}
    </div>
  );
}

export default Home;
