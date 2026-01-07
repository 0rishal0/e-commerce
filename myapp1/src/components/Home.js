import React, { useState, useEffect } from "react";
import axios from "axios";
import Carousel from "react-bootstrap/Carousel";


function Home() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get("http://127.0.0.1:8000/");
        console.log(response.data);
        setData(response.data);
      } catch (err) {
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
       <p style={{fontSize:"30px",padding:"0px,40px,40px,40px"}}>{data?.message}</p>
<Carousel interval={3000}>
  <Carousel.Item>
    <img
      className="d-block w-100"
      src="http://127.0.0.1:8000/media/products/batman.jpg"
      alt="Batman"
      style={{ height: "600px", objectFit: "cover" }}
    />
  </Carousel.Item>

  <Carousel.Item>
    <img
      className="d-block w-100"
      src="http://127.0.0.1:8000/media/products/batman.jpg"
      alt="Joker"
      style={{ height: "600px", objectFit: "cover" }}
    />
  </Carousel.Item>
</Carousel>

    </div>
  );
}

export default Home;


