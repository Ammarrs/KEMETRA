import { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  FaUser,
  FaBookmark,
  FaHistory,
  FaCog,
  FaSignOutAlt,
  FaCamera,
} from "react-icons/fa";

import { useProfile } from "../../context/Profile/profileContext";
import { useAuth } from "../../context/Authentication/authContext";

export default function ProfileSidebar() {
  const { profile, loading, updateProfileImage } = useProfile();
  const { logout, token } = useAuth();

  const navigate = useNavigate();

  const [isUploading, setIsUploading] = useState(false);
  const [imageError, setImageError] = useState("");
  const [activeItem, setActiveItem] = useState("Overview");

  const profileImage = profile?.profileImage?.image_url;

  const handleImageChange = async (event) => {
    const file = event.target.files?.[0];

    event.target.value = "";

    if (!file) return;

    setImageError("");

    const allowedTypes = ["image/jpeg", "image/jpg", "image/png"];

    if (!allowedTypes.includes(file.type)) {
      setImageError("Please select a JPG or PNG image.");
      return;
    }

    if (file.size > 10 * 1024 * 1024) {
      setImageError("Image size must not exceed 10 MB.");
      return;
    }

    setIsUploading(true);

    try {
      await updateProfileImage(file);
    } catch (err) {
      setImageError(err.message);
    } finally {
      setIsUploading(false);
    }
  };

  const menuItems = [
    {
      name: "Overview",
      icon: FaUser,
      section: "account-details",
    },
    {
      name: "Saved Places",
      icon: FaBookmark,
      section: "saved-places",
    },
    {
      name: "My Activity",
      icon: FaHistory,
      section: "recently-explored",
    },
    {
      name: "Settings",
      icon: FaCog,
      path: "/settings",
    },
  ];

  const handleNavigation = (item) => {
    if (item.path) {
      navigate(item.path);
      return;
    }

    setActiveItem(item.name);

    document.getElementById(item.section)?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <aside className="w-full rounded-2xl border border-[#E8DDCB] bg-white p-6 shadow-sm lg:w-72 lg:shrink-0">
      {/* Profile Picture */}
      <div className="flex flex-col items-center text-center">
        <div className="relative">
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full bg-[#EDE2CF]">
            {profileImage ? (
              <img
                src={profileImage}
                alt="Profile"
                className="h-full w-full object-cover"
              />
            ) : (
              <FaUser className="text-4xl text-[#9B7B4F]" />
            )}
          </div>

          <label
            htmlFor="profile-image"
            className={`absolute bottom-0 right-0 flex h-8 w-8 items-center justify-center rounded-full bg-[#A67C45] text-white shadow-md hover:bg-[#8B6638] ${
              isUploading || !profile || !token
                ? "cursor-not-allowed opacity-50"
                : "cursor-pointer"
            }`}
            title="Change profile picture"
          >
            <FaCamera size={13} />
          </label>

          <input
            id="profile-image"
            type="file"
            accept="image/jpeg,image/png"
            className="hidden"
            disabled={isUploading || !profile || !token}
            onChange={handleImageChange}
          />
        </div>

        {isUploading && (
          <p className="mt-2 text-xs text-[#806D55]">
            Uploading image...
          </p>
        )}

        {imageError && (
          <p role="alert" className="mt-2 text-xs text-red-600">
            {imageError}
          </p>
        )}

        <h2 className="mt-4 text-xl font-bold text-[#493722]">
          {loading ? "Loading..." : profile?.fullName || "Your Name"}
        </h2>

        <p className="mt-1 text-sm text-[#8B7964]">
          Explorer Member
        </p>

        <span className="mt-3 rounded-full bg-[#F5EBD9] px-4 py-1 text-xs font-semibold text-[#9B713D]">
          KEMETRA Explorer
        </span>
      </div>

      {/* Navigation */}
      <nav className="mt-8 space-y-2">
        {menuItems.map((item) => {
          const Icon = item.icon;

          return (
            <button
              key={item.name}
              type="button"
              onClick={() => handleNavigation(item)}
              className={`flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium transition-colors ${
                activeItem === item.name
                  ? "bg-[#F5EBD9] text-[#8B6638]"
                  : "text-[#756552] hover:bg-[#FAF7F0]"
              }`}
            >
              <Icon size={16} />
              {item.name}
            </button>
          );
        })}
      </nav>

      {/* Logout */}
      <div className="mt-8 border-t border-[#EDE5D8] pt-5">
        <button
          type="button"
          onClick={logout}
          className="flex w-full items-center gap-3 rounded-xl px-4 py-3 text-left text-sm font-medium text-red-600 transition-colors hover:bg-red-50"
        >
          <FaSignOutAlt size={16} />
          Log Out
        </button>
      </div>
    </aside>
  );
}