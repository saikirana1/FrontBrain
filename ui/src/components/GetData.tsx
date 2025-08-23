import { useQuery } from "@tanstack/react-query";
import axios from "axios";
import { useState } from "react";
function GetData() {
  const [data, setData] = useState(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);
  const datafun = async () => {
    try {
      const res = await axios.get("http://localhost:4000/products");
      setData(res.data);
      setIsLoading(false);
      console.log(res.data);
    } catch (err) {
      setError("Failed to fetch products data");
      console.log(err);
    } finally {
      setIsLoading(false);
    }
  };
  const handlesubmit = () => {
    console.log("clicked");
    setIsLoading(true);
    datafun();
  };
  if (isLoading) {
    return <div>loading....</div>;
  }
  if (error) {
    return <div>{error}</div>;
  }
  return (
    <>
      <div>hi</div>
      <button type="button" onClick={handlesubmit}>
        getdata
      </button>
      {data &&
        data.map((item: any, index: number) => (
          <div key={index}>{item.name}</div>
        ))}
    </>
  );
}

export default GetData;
