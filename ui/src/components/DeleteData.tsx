import axios from "axios";
import { useMutation } from "@tanstack/react-query";

function DeleteData() {
  const deleteData = async () => {
    const id = 7; // hardcoded example, you can pass dynamically
    const res = await axios.delete(`http://localhost:4000/products/${id}`, {
      headers: { Authorization: "Bearer abc123" },
    });
    return res.data;
  };

  const { mutate, data } = useMutation({ mutationFn: deleteData });

  const handleDelete = () => {
    mutate();
  };

  return (
    <div>
      <button type="button" onClick={handleDelete}>
        Delete
      </button>
      {data && <p>✅ Deleted: {JSON.stringify(data)}</p>}
    </div>
  );
}

export default DeleteData;
