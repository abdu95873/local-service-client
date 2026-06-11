import { createContext, useContext, useEffect, useState } from "react";
import {
  GoogleAuthProvider,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  signInWithPopup,
  signOut,
  updateProfile,
} from "firebase/auth";
import { auth } from "../firebase";
import api from "../utils/api";

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const stored = localStorage.getItem("ls_user");
    return stored ? JSON.parse(stored) : null;
  });
  const [firebaseUser, setFirebaseUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsub = onAuthStateChanged(auth, (u) => {
      setFirebaseUser(u);
      setLoading(false);
    });
    return unsub;
  }, []);

  const register = async ({ name, email, phone, password }) => {
    const fbCred = await createUserWithEmailAndPassword(auth, email, password);
    await updateProfile(fbCred.user, { displayName: name });
    const { data } = await api.post("/api/auth/register", { name, email, phone, password });
    _saveSession(data);
    return data;
  };

  const login = async ({ email, password }) => {
    await signInWithEmailAndPassword(auth, email, password);
    const { data } = await api.post("/api/auth/login", { email, password });
    _saveSession(data);
    return data;
  };

  const googleLogin = async () => {
    const result = await signInWithPopup(auth, new GoogleAuthProvider());
    const idToken = await result.user.getIdToken();
    const { data } = await api.post("/api/auth/firebase", { token: idToken });
    _saveSession(data);
    return data;
  };

  const logout = async () => {
    await signOut(auth);
    await api.post("/api/auth/logout").catch(() => {});
    localStorage.removeItem("ls_token");
    localStorage.removeItem("ls_user");
    setUser(null);
  };

  const _saveSession = ({ token, user: userData }) => {
    localStorage.setItem("ls_token", token);
    localStorage.setItem("ls_user", JSON.stringify(userData));
    setUser(userData);
  };

  const isAdmin = user?.role === "admin";
  const isProvider = user?.role === "provider";

  return (
    <AuthContext.Provider value={{
      user, firebaseUser, loading,
      register, login, googleLogin, logout,
      isAdmin, isProvider,
    }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
