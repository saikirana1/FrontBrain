import { useQuery } from "@tanstack/react-query";
import axios from "axios";

function GetData() {
  const queryfn = async () => {
    const id = "2";
    const res = await axios.get(`http://localhost:4000/products/${id}`);
    return res.data;
  };

  const { data, isLoading, isError, error, refetch } = useQuery({
    queryKey: ["pid"],
    queryFn: queryfn,
    enabled: false,
  });

  const handleclick = () => {
    refetch();
  };

  if (isLoading) {
    return <div>Loading...</div>;
  }

  if (isError) {
    return <div>Error: {(error as Error).message}</div>;
  }

  return (
    <>
      <div>
        <button type="button" onClick={handleclick}>
          getdata
        </button>
      </div>

      {data && <div>{data.name}</div>}

      {Array.isArray(data) &&
        data.map((item: any, index: number) => (
          <div key={index}>{item.name}</div>
        ))}
    </>
  );
}

export default GetData;
