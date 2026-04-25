import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { loginUser, logoutUser, observeAuthState, registerUser } from '../services/authService';
import { getUserProfile } from '../services/userService';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [userProfile, setUserProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  const refreshProfile = async (uid) => {
    if (!uid) {
      setUserProfile(null);
      return null;
    }

    const profile = await getUserProfile(uid);
    setUserProfile(profile);
    return profile;
  };

  useEffect(() => {
    const unsubscribe = observeAuthState(async (currentUser) => {
      setUser(currentUser);

      if (currentUser) {
        await refreshProfile(currentUser.uid);
      } else {
        setUserProfile(null);
      }

      setLoading(false);
    });

    return unsubscribe;
  }, []);

  const value = useMemo(
    () => ({
      user,
      userProfile,
      loading,
      refreshProfile,
      signIn: loginUser,
      signUp: registerUser,
      signOut: logoutUser,
    }),
    [loading, user, userProfile]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
