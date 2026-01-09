document.addEventListener("mouseover",(event) => {
    const x=event.clientX /window.innerWidth-0.5;
    const y=event.clientY/window.innerHeight-0.5;

    document.querySelectorAll(".parallax").forEach((element)=>{
        const speed=element.getAttribute("data-speed");
        element.style.transform=`translate(${x*speed*20}px, ${y*speed*20}px)`;
    })
})

// Sign in page 
const signinButton=document.getElementById("signinButton");
const signinPage=document.getElementById("signinPage");
const closeIcon=document.getElementById("closeIcon");

signinButton.addEventListener("click",function(){
    signinPage.classList.remove("closeSignin");
    signinPage.classList.add("openSignin")
})

closeIcon.addEventListener("click",function(){
    signinPage.classList.remove("openSignin");
    signinPage.classList.add("closeSignin")
})

document.addEventListener("DOMContentLoaded", () => {
  // Select input fields  queryselector becasue you don't provided id to input
  const usernameInput = document.querySelector("#signinPage input[placeholder='UserName']");
  const emailInput = document.querySelector("#signinPage input[placeholder='Email']");
  const passwordInput = document.querySelector("#signinPage input[placeholder='Passwoord']");
  const confirmPasswordInput = document.querySelector("#signinPage input[placeholder='confirm Passwoord']");

  // Select message elements
  const infoUsername = document.getElementById("infoUsername");
  const infoEmail = document.getElementById("infoEmail");
  const errorPassword = document.getElementById("errorPassword");
  const errorConfirmPassword = document.getElementById("errorConfirmPassword");

  // Submit button
  const submitBtn = document.querySelector("#signinPage .submit-btn");

  // Helper: reset messages
  function clearMessages() {
    infoUsername.textContent = "";
    infoEmail.textContent = "";
    errorPassword.textContent = "";
    errorConfirmPassword.textContent = "";
  }

  // On submit button click
  submitBtn.addEventListener("click", (event) => {
    event.preventDefault();
    clearMessages();

    let valid = true;

    // Username check
    // if (usernameInput.value.trim() === "") {
    //   infoUsername.textContent = "Please enter your username.";
    //   infoUsername.style.color = "red";
    //   valid = false;
    // }

    const usernameValue = usernameInput.value.trim();
    if(usernameValue === ""){
        infoUsername.textContent = "Please enter your username.";
        infoUsername.style.color = "red";
        valid = false;
    }

    // Email check (must include @gmail.com)
    const emailValue = emailInput.value.trim();
    if (emailValue === "") {
      infoEmail.textContent = "Please enter your email.";
      infoEmail.style.color = "red";
      valid = false;
    } else if (!emailValue.includes("@gmail.com")) {
      infoEmail.textContent = "Email must be a Gmail address (@gmail.com).";
      infoEmail.style.color = "red";
      valid = false;
    }

    // Password check
    if (passwordInput.value.trim() === "") {
      errorPassword.textContent = "Password is required.";
      valid = false;
    } else if (passwordInput.value.trim().length < 6) {
      errorPassword.textContent = "Password must be at least 6 characters.";
      valid = false;
    }

    // Confirm password check
    if (confirmPasswordInput.value.trim() === "") {
      errorConfirmPassword.textContent = "Please confirm your password.";
      valid = false;
    } else if (passwordInput.value.trim() !== confirmPasswordInput.value.trim()) {
      errorConfirmPassword.textContent = "Passwords do not match.";
      valid = false;
    }

    // Success message
    if (valid) {
      infoUsername.style.color = "green";
      infoEmail.style.color = "green";
      infoUsername.textContent = "Username looks good!";
      infoEmail.textContent = "Gmail address accepted!";
      alert("Sign-In Successful ✅");
    }
  });
});
