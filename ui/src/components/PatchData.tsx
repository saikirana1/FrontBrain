import { useState } from "react";
import axios from "axios";
import { useMutation } from "@tanstack/react-query";

function PatchData() {
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const patchData = async () => {
    const updateFields: Record<string, any> = {};
    if (name) updateFields.name = name;
    if (price) updateFields.price = parseFloat(price); // ensure number

    const res = await axios.patch(
      `http://localhost:4000/products/${id}`,
      updateFields,
      { headers: { Authorization: "Bearer abc123" } }
    );
    return res.data;
  };

  const { mutate, data } = useMutation({ mutationFn: patchData });

  const handlePatch = (e: React.FormEvent) => {
    e.preventDefault();
    mutate();
  };

  return (
    <form onSubmit={handlePatch}>
      <label>
        Product ID:
        <input type="text" value={id} onChange={(e) => setId(e.target.value)} />
      </label>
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
      <button type="submit">Patch Product</button>
      {data && <p>✅ Product patched: {JSON.stringify(data)}</p>}
    </form>
  );
}

export default PatchData;
