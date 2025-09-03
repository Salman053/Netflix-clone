// Import the functions you need from the SDKs you need
import { createUserWithEmailAndPassword, getAuth, signInWithEmailAndPassword, signOut } from "firebase/auth";
import { addDoc, collection, getFirestore } from "firebase/firestore";
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.2/firebase-app.js";
// TODO: Add SDKs for Firebase products that you want to use
// https://firebase.google.com/docs/web/setup#available-libraries

// Your web app's Firebase configuration
const firebaseConfig = {
  apiKey: "AIzaSyCHTgBrcLUpNZJ2OiwWEvEYgvYWBiwXh4Y",
  authDomain: "netflix-clone-c1809.firebaseapp.com",
  projectId: "netflix-clone-c1809",
  storageBucket: "netflix-clone-c1809.appspot.com",
  messagingSenderId: "490538605051",
  appId: "1:490538605051:web:ce9e698603aca7dd07d35e",
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

// const auth = getAuth(app);
const db = getFirestore(app);

// const signup = async (name, email, password) => {
//   try {
//     const response = await createUserWithEmailAndPassword(
//       auth,
//       email,
//       password
//     );
//     const user = response.user;
//     await addDoc(
//       collection(db, "user", {
//         uid: user.id,
//         name,
//         authProvider: "local",
//         email,
//       })
//     );
//   } catch (error) {
//     console.log(error)
//     alert(error)
//   }
// };


const login = async (email, password) => {
  try {
await signInWithEmailAndPassword(auth, email, password);

  } catch (error) {
    console.log(error)
    alert(error)
  }
}

const logout = async () => {
  try {
    await signOut(auth);
  } catch (error) {
    console.log(error)
    alert(error)
  }
}

export {auth,db,login,logout};