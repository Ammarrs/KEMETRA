import { useState } from "react";
import {
  FaUser,
  FaEnvelope,
  FaMapMarkerAlt,
  FaCalendarAlt,
  FaEdit,
  FaSave,
  FaTimes,
} from "react-icons/fa";

import { useProfile } from "../../context/Profile/profileContext";

export default function AccountDetails() {
  const { profile, loading, error, updateProfile } = useProfile();

  const [isEditing, setIsEditing] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [saveError, setSaveError] = useState("");

  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    location: "",
  });

  const user = {
    fullName: profile?.fullName || "",
    email: profile?.email || "",
    location: profile?.location || "",
    memberSince: profile?.memberSince
      ? new Date(profile.memberSince).toLocaleDateString("en-US", {
          month: "long",
          year: "numeric",
        })
      : "",
  };

  const handleEdit = () => {
    setFormData({
      fullName: user.fullName,
      email: user.email,
      location: user.location,
    });

    setSaveError("");
    setIsEditing(true);
  };

  const handleSave = async () => {
    setSaveError("");

    if (!formData.fullName.trim()) {
      setSaveError("Full name is required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email.trim())) {
      setSaveError("Please enter a valid email address.");
      return;
    }

    setIsSaving(true);

    try {
      await updateProfile({
        fullName: formData.fullName.trim(),
        email: formData.email.trim(),
        location: formData.location.trim(),
      });

      setIsEditing(false);
    } catch (err) {
      setSaveError(err.message);
    } finally {
      setIsSaving(false);
    }
  };

  const handleCancel = () => {
    setFormData({
      fullName: user.fullName,
      email: user.email,
      location: user.location,
    });

    setSaveError("");
    setIsEditing(false);
  };

  const fields = [
    {
      label: "Full Name",
      key: "fullName",
      icon: FaUser,
    },
    {
      label: "Email Address",
      key: "email",
      icon: FaEnvelope,
    },
    {
      label: "Location",
      key: "location",
      icon: FaMapMarkerAlt,
    },
    {
      label: "Member Since",
      key: "memberSince",
      icon: FaCalendarAlt,
    },
  ];

  return (
    <section className="rounded-2xl border border-[#E8DDCB] bg-white p-5 shadow-sm sm:p-7">
      {/* Header */}
      <div className="flex flex-col gap-4 border-b border-[#EDE5D8] pb-5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold text-[#493722]">
            Account Details
          </h2>

          <p className="mt-1 text-sm text-[#806D55]">
            View and manage your personal information.
          </p>
        </div>

        {!isEditing ? (
          <button
            type="button"
            onClick={handleEdit}
            disabled={loading || !profile}
            className="flex items-center justify-center gap-2 rounded-lg bg-[#A67C45] px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-[#8B6638] disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FaEdit />
            Edit Profile
          </button>
        ) : (
          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleSave}
              disabled={isSaving}
              className="flex items-center gap-2 rounded-lg bg-[#A67C45] px-4 py-2 text-sm text-white hover:bg-[#8B6638] disabled:cursor-not-allowed disabled:opacity-50"
            >
              <FaSave />
              {isSaving ? "Saving..." : "Save"}
            </button>

            <button
              type="button"
              onClick={handleCancel}
              disabled={isSaving}
              className="flex items-center gap-2 rounded-lg border border-[#E8DDCB] px-4 py-2 text-sm text-[#493722] hover:bg-[#FAF7F0] disabled:opacity-50"
            >
              <FaTimes />
              Cancel
            </button>
          </div>
        )}
      </div>

      {/* Loading */}
      {loading && (
        <p className="mt-5 text-sm text-[#806D55]">
          Loading profile...
        </p>
      )}

      {/* Error */}
      {(saveError || (error && !profile)) && (
        <p
          role="alert"
          className="mt-5 rounded-lg bg-red-50 p-3 text-sm text-red-600"
        >
          {saveError || error}
        </p>
      )}

      {!loading && !profile && !error && (
        <p className="mt-5 text-sm text-[#806D55]">
          Please log in to view your account details.
        </p>
      )}

      {/* Account Information */}
      <div className="mt-6 grid grid-cols-1 gap-6 sm:grid-cols-2">
        {fields.map((field) => {
          const Icon = field.icon;

          return (
            <div key={field.key} className="flex items-start gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-[#F5EBD9] text-[#9B713D]">
                <Icon />
              </div>

              <div className="min-w-0 flex-1">
                <p className="mb-2 text-sm text-[#8B7964]">
                  {field.label}
                </p>

                {isEditing && field.key !== "memberSince" ? (
                  <input
                    type={field.key === "email" ? "email" : "text"}
                    value={formData[field.key]}
                    disabled={isSaving}
                    onFocus={(event) => event.target.select()}
                    onChange={(event) =>
                      setFormData({
                        ...formData,
                        [field.key]: event.target.value,
                      })
                    }
                    className="w-full rounded-lg border border-[#D8C8B1] bg-white px-3 py-2 text-sm text-[#493722] outline-none focus:border-[#A67C45]"
                  />
                ) : (
                  <p className="break-words font-semibold text-[#493722]">
                    {user[field.key] || "—"}
                  </p>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}