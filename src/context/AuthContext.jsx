import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  onAuthStateChanged, 
  signOut,
  GoogleAuthProvider,
  signInWithPopup,
} from 'firebase/auth';
import { auth, db } from '../firebase/config';
import { doc, setDoc } from 'firebase/firestore'; 

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [currentUser, setCurrentUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, user => {
      setCurrentUser(user);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const createUserProfile = async (user, username, email) => {
      const userRef = doc(db, "users", user.uid);
      await setDoc(userRef, {
          userId: user.uid,
          email: email,
          username: username, 
          profileImageUrl: user.photoURL || '',
          interests: [],
      }, { merge: true });
  };
  
  const googleSignIn = async () => {
      const provider = new GoogleAuthProvider();
      try {
          const result = await signInWithPopup(auth, provider);
          const defaultUsername = result.user.email.split('@')[0];
          await createUserProfile(result.user, defaultUsername, result.user.email);
          return result;
      } catch (error) {
          console.error("Pop-up ile giriş hatası:", error);
          alert(`Giriş sırasında bir hata oluştu: ${error.message}`);
          return;
      }
  };

  const logout = () => {
    return signOut(auth);
  };

  const value = {
    currentUser,
    logout,
    googleSignIn,
  };

  return (
    <AuthContext.Provider value={value}>
      {!loading && children}
    </AuthContext.Provider>
  );
};