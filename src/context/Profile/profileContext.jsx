import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

import { useAuth } from "../Authentication/authContext";
import * as profileApi from "../../services/profileApi";

const ProfileContext = createContext();

export function ProfileProvider({ children }) {
  const { token } = useAuth();

  const [profile, setProfile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    setProfile(null);
    setError("");

    if (!token) {
      setLoading(false);
      return;
    }

    setLoading(true);

    profileApi
      .getProfile(token)
      .then((data) => {
        if (active) setProfile(data);
      })
      .catch((err) => {
        if (active) setError(err.message);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [token]);

  const updateProfile = async (data) => {
    setError("");

    try {
      const updatedProfile = await profileApi.updateProfile(
        token,
        data
      );

      setProfile(updatedProfile);

      return updatedProfile;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  const updateProfileImage = async (image) => {
    setError("");

    try {
      const data = await profileApi.updateProfileImage(
        token,
        image
      );

      setProfile((previous) => ({
        ...previous,
        profileImage: data.profileImage,
      }));

      return data;
    } catch (err) {
      setError(err.message);
      throw err;
    }
  };

  return (
    <ProfileContext.Provider
      value={{
        profile,
        loading,
        error,
        updateProfile,
        updateProfileImage,
      }}
    >
      {children}
    </ProfileContext.Provider>
  );
}

export default ProfileContext;

export const useProfile = () => useContext(ProfileContext);