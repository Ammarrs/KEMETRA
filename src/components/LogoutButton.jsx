import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/Authentication/authContext";

function LogoutButton() {
  const { logout } = useAuth();
  return (
    <Link to="/login">
      <button onClick={logout} className="border hover:cursor-pointer border-divider rounded-md px-2 py-1 text-background">
        Logout
      </button>
    </Link>
  );
}

export default LogoutButton;
