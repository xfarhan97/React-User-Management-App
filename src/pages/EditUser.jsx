import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

export default function EditUser() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch(`https://dummyjson.com/users/${id}`)
      .then(res => res.json())
      .then(data => setUser(data));
  }, [id]);

  async function handleSubmit(updatedData) {
    const res = await fetch(`https://dummyjson.com/users/${id}`, {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(updatedData),
    });

    const updatedUser = await res.json();

    // ✅ Save updated user
    localStorage.setItem("updatedUser", JSON.stringify(updatedUser));

    navigate("/");
  }

  if (!user) return <p>Loading...</p>;

  return <UserForm onSubmit={handleSubmit} initialData={user} />;
}