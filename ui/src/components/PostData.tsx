import React, { useState } from "react";
import { useMutation } from "@tanstack/react-query";
import axios from "axios";

function PostData() {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [userId, setUserId] = useState("");

  const postData = async () => {
    const res = await axios.post(
      "http://localhost:4000/products",
      {
        name,
        price,
        userId,
      },

      { headers: { Authorization: "Bearer abc123" } }
    );
    return res.data;
  };

  const { mutate, data } = useMutation({ mutationFn: postData });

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
      {data && <p>✅ Product Created: {JSON.stringify(data)}</p>}
    </form>
  );
}
export default PostData;
