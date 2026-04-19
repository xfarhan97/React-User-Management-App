import { useNavigate } from "react-router-dom";
import UserForm from "../components/UserForm";

export default function AddUser() {
  const navigate = useNavigate();

  async function handleSubmit(data) {
    const res = await fetch("https://dummyjson.com/users/add", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const newUser = await res.json();

    // ✅ Store multiple users
    let storedUsers = JSON.parse(localStorage.getItem("newUsers")) || [];
    storedUsers.push(newUser);
    localStorage.setItem("newUsers", JSON.stringify(storedUsers));

    navigate("/");
  }

  return <UserForm onSubmit={handleSubmit} />;
}