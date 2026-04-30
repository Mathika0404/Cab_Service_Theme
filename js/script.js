window.addEventListener("load", () => {

  const preloader = document.getElementById("preloader");

  setTimeout(() => {
    preloader.style.transition = "opacity 0.5s ease";
    preloader.style.opacity = "0";

    setTimeout(() => {
      preloader.style.display = "none";
    }, 500);

  }, 3000); // 3 seconds

});

function goTo404(){
  window.location.href = "404.html";
}

  /* SCROLL EFFECT */
  window.addEventListener("scroll", () => {
    document.querySelector(".navbar")
      .classList.toggle("scrolled", window.scrollY > 50);
  });

    /* MOBILE MENU */
  const menuBtn = document.getElementById("menu-btn");
  const navLinks = document.getElementById("nav-links");

  menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("open");
    menuBtn.classList.toggle("active");
  });

  /* DROPDOWN (ARROW ONLY) */
  document.querySelectorAll(".dropdown .arrow").forEach(arrow => {
    arrow.addEventListener("click", (e) => {
      e.preventDefault();
      e.stopPropagation();
      arrow.closest(".dropdown").classList.toggle("active");
    });
  });


/* OPEN LOGIN */
function openLogin(){
  document.getElementById("loginModal").style.display = "flex";

  isSignup = false;
  updateForm();
}

/* OPEN SIGNUP */
function openSignup(){
  document.getElementById("loginModal").style.display = "flex";

  isSignup = true;
  updateForm();
}

/* CLOSE */
function closeLogin(){
  document.getElementById("loginModal").style.display = "none";
}

let isSignup = false;

function toggleAuth(){
  isSignup = !isSignup;
  updateForm();
}

function updateForm(){

  document.getElementById("formTitle").innerText =
    isSignup ? "Create Account to Book a Ride" : "Login to Book Your Ride";

  document.getElementById("formSubtitle").innerText =
    isSignup
      ? "Sign up to book taxis, track rides and manage bookings"
      : "Enter your details to access cab booking services";

  document.getElementById("submitBtn").innerText =
    isSignup ? "Sign Up" : "Log In";

  document.getElementById("switchText").innerText =
    isSignup
      ? "Already have an account?"
      : "Don't have an account?";

  document.querySelector(".switch-text a").innerText =
    isSignup ? "Log in" : "Sign up";

  document.getElementById("fullName").style.display =
    isSignup ? "block" : "none";

  document.getElementById("phoneNumber").style.display =
    isSignup ? "block" : "none";

  document.getElementById("confirmPassword").style.display =
    isSignup ? "block" : "none";

  const btn = document.getElementById("submitBtn");

  if(isSignup){
    btn.classList.add("signup-style");
  }else{
    btn.classList.remove("signup-style");
  }

}

/* SUBMIT */
function handleAuthSubmit(event){
  event.preventDefault();
  window.location.href = "404.html";
}

/* PASSWORD TOGGLE */
function togglePassword(){
  const password = document.getElementById("loginPassword");
  const eyeIcon = document.getElementById("eyeIcon");

  if(password.type === "password"){
    password.type = "text";
    eyeIcon.classList.replace("fa-eye-slash","fa-eye");
  }else{
    password.type = "password";
    eyeIcon.classList.replace("fa-eye","fa-eye-slash");
  }
}

/* OUTSIDE CLICK CLOSE */
window.addEventListener("click", function(e){
  const modal = document.getElementById("loginModal");
  if(e.target === modal){
    modal.style.display = "none";
  }
});