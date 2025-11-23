import { initializeApp } from "firebase/app"; 
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { 
  createUserWithEmailAndPassword, 
  getAuth, 
  signInWithEmailAndPassword, 
  signOut 
} from "firebase/auth";
import { toast } from "react-toastify";

// 🔑 Firebase config (apiKey is read from .env)
const firebaseConfig = {
  apiKey: import.meta.env.VITE_FIREBASE_API_KEY,

  authDomain: "netflix-clone-a88d7.firebaseapp.com",
  projectId: "netflix-clone-a88d7",
  storageBucket: "netflix-clone-a88d7.appspot.com",
  messagingSenderId: "9215153121",
  appId: "1:9215153121:web:4e4f243e7bf9cfcaa538a0",
  measurementId: "G-6YSVRNE704"
};

// 🔥 Initialize Firebase
const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const auth = getAuth(app);

// 📝 Signup function
const signup = async (name, email, password) => {
  try {
    const res = await createUserWithEmailAndPassword(auth, email, password);
    const user = res.user;

    // Save user info in Firestore
    await addDoc(collection(db, "users"), {
      uid: user.uid,
      name,
      authProvider: "local",
      email,
    });

    toast.success("Signup successful 🎉");
  } catch (error) {
    console.error(error);
    const errorMessage = error.code 
      ? error.code.split("/")[1].split("-").join(" ") 
      : "Something went wrong";
    toast.error(errorMessage);
  }
};

// 🔑 Login function
const login = async (email, password) => {
  try {
    await signInWithEmailAndPassword(auth, email, password);
    toast.success("Login successful ✅");
  } catch (error) {
    console.error(error);
    const errorMessage = error.code 
      ? error.code.split("/")[1].split("-").join(" ") 
      : "Something went wrong";
    toast.error(errorMessage);
  }
};

// 🚪 Logout function
const logout = () => {
  signOut(auth);
  toast.info("Logged out 👋");
};

// 📦 Export Firebase helpers
export { app, db, auth, login, signup, logout };

