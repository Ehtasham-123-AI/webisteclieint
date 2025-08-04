import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import { getDatabase, ref, set, onChildAdded, remove } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-database.js";
import { getAuth, createUserWithEmailAndPassword,signInWithEmailAndPassword } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import { getAnalytics } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-analytics.js";



const firebaseConfig = {
    apiKey: "AIzaSyAlLdN1gLy3LlEJakxiUMFwDmlQ_s8XvXg",
    authDomain: "fmp-project-1e24b.firebaseapp.com",
    projectId: "fmp-project-1e24b",
    storageBucket: "fmp-project-1e24b.appspot.com",
    messagingSenderId: "22498569138",
    appId: "1:22498569138:web:1e9ab28ca79e0c73e152ab",
    measurementId: "G-FCX4B9HDGE"
  };

const app = initializeApp(firebaseConfig);
const db = getDatabase(app);
const auth = getAuth(app);
getAnalytics(app);

    // error div none
    const error_measge = document.getElementById('error_measge');
    error_measge.style.display ="none";

// var usersregisters = ref(db,"usersadd");

    // signIn logic


  window.signup = async function () {
  const firstName = document.getElementById('fname');
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  const firstName_1 = firstName.value;
  const email_1 = email.value;
  const password_1 = password.value;
  try {
    if(!(firstName.value && email.value && password.value.trim())){
      error_measge.style.display ="block";
       error_measge.innerHTML = "PLease fill the form";
       return
    }
    const userCreate = await createUserWithEmailAndPassword(auth, email_1, password_1);
    error_measge.style.display ="block";
    error_measge.innerHTML = 'Sign-up successful:'+ userCreate.user.email;
    // alert('Sign-up successful:', userCreate.user);
    firstName.value="";
    email.value = "";
    password.value = "";
  } catch (error) {
    error_measge.style.display ="block";
    error_measge.innerHTML = 'Sign-up failed:', error.message;
    // alert('Sign-up failed:', error.message);
  }
}

// Login logic 
window.Login = async function () {
  const email = document.getElementById('email');
  const password = document.getElementById('password');
  var email_login = email.value;
  var password_login = password.value;
  try {
    if(!(email.value && password.value.trim())){
      error_measge.style.display ="block";
      error_measge.innerHTML = "Please Fill the form";
      return
    }
    const loginUser = await signInWithEmailAndPassword(auth, email_login, password_login);
     error_measge.style.display ="block";
    error_measge.innerHTML = 'Login successful: '+ loginUser.user.email;
    email.value="";
    password.value="";
     window.location.href = "index.html"
  
    // alert('login successful:', loginUser.user);
  } catch (error) {
    error_measge.style.display ="block";
    error_measge.innerHTML = 'login failed:'+ error.message;
    // alert('login failed:', error.message);
  }

};

window.logoutUser = function () {
  signOut(auth)
    .then(() => {
      window.location.href = "login.html";
       alert("User signed out successfully");
    })
    .catch((error) => {
      console.error("Sign-out error:", error);
    });
};
