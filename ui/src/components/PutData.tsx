import { useState } from "react";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";
function PutData() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [userId, setUserId] = useState("");

  const putData = async () => {
    const id = 2;
    const res = await axios.put(
      `http://localhost:4000/products/${id}`,
      {
        name,
        price,
        userId,
      },

      { headers: { Authorization: "Bearer abc123" } }
    );
    return res.data;
  };

  const { mutate, data } = useMutation({ mutationFn: putData });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  return (
    <form onSubmit={handleSubmit}>
      <label>
        Name:
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
      </label>
      <label>
        Price:
        <input
          type="text"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
      </label>
      <label>
        User ID:
        <input
          type="text"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />
      </label>
      <button type="submit">Submit</button>
      {data && <p>✅ Product Updated: {JSON.stringify(data)}</p>}
    </form>
  );
}
export default PutData;
