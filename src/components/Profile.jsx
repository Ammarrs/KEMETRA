// import React from "react";

// function Profile() {
//   return (
//     <div className="flex gap-5 items-center">
//       <div className="profile text-center border border-primary rounded-full p-2">
//         <span className="text-primary">AM</span>
//       </div>
//       <div className="info flex flex-col">
//         <span>Ammar Meshaal</span>
//         <span>User Profile</span>
//       </div>
//     </div>
//   );
// }

// export default Profile;

import React from "react";
import { Link } from "react-router-dom";
import { useAuth } from "../context/Authentication/authContext";

const getInitials = (name) => {
  return name
    .trim()
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0].toUpperCase())
    .slice(0, 2)
    .join("");
};

function Profile({
  name = "user.name",
  role = "user.role",
  initials = "getInitials(name)",
  onNavigate,
}) {
  const { user } = useAuth();
  
  return (
    <Link
      to="/profile"
      onClick={onNavigate}
      className="flex items-center gap-3 rounded-lg p-2 transition-colors hover:bg-background/5"
    >
      <div className="flex h-15 w-15 shrink-0 bg-surface items-center justify-center rounded-full border border-primary font-display text-lg font-bold text-primary">
        {initials}
      </div>
      <div>
        <p className="text-3xl font-display font-bold text-foreground">
          {name}
        </p>
        <p className="text-xs text-muted-foreground">{role} · Profile</p>
      </div>
    </Link>
  );
}

export default Profile;
