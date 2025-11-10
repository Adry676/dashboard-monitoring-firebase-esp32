// js/auth.js

auth.onAuthStateChanged(function(user) {
  if (user) {
    var displayName = user.email;
    var uid = user.uid;
    
    console.log('User logged in:', displayName);
    
    document.getElementById("authentication-bar").style.display = "block";
    document.getElementById("user-details").innerHTML = displayName;
    document.getElementById("login-form").style.display = "none";
    document.getElementById("content-sign-in").style.display = "block";
    
  } else {
    console.log('User logged out');
    
    document.getElementById("authentication-bar").style.display = "none";
    document.getElementById("login-form").style.display = "block";
    document.getElementById("content-sign-in").style.display = "none";
  }
});

document.getElementById("login-button").addEventListener('click', function(e) {
  e.preventDefault();
  
  var email = document.getElementById("input-email").value;
  var password = document.getElementById("input-password").value;
  
  console.log('Attempting login...');
  
  auth.signInWithEmailAndPassword(email, password)
    .then(function(result) {
      console.log("Login berhasil");
      document.getElementById("input-email").value = "";
      document.getElementById("input-password").value = "";
      document.getElementById("error-message").innerHTML = "";
    })
    .catch(function(error) {
      var errorCode = error.code;
      var errorMessage = error.message;
      
      console.error('Login error:', errorCode, errorMessage);
      
      if (errorCode === 'auth/user-not-found') {
        document.getElementById("error-message").innerHTML = "User tidak ditemukan";
      } else if (errorCode === 'auth/wrong-password') {
        document.getElementById("error-message").innerHTML = "Password salah";
      } else if (errorCode === 'auth/invalid-email') {
        document.getElementById("error-message").innerHTML = "Format email salah";
      } else if (errorCode === 'auth/too-many-requests') {
        document.getElementById("error-message").innerHTML = "Terlalu banyak percobaan. Coba lagi nanti.";
      } else {
        document.getElementById("error-message").innerHTML = errorMessage;
      }
    });
});

document.getElementById("logout-link").addEventListener('click', function(e) {
  e.preventDefault();
  console.log('Logging out...');
  auth.signOut();
});