// LOGIN FORM VALIDATION
let loginForm = document.getElementById("loginForm");

if(loginForm){
  loginForm.addEventListener("submit", function(e){
    let email = loginForm.querySelector("input[name='email']").value.trim();
    let pass = loginForm.querySelector("input[name='password']").value.trim();

    if(email === "" || pass === ""){
      e.preventDefault();
      alert("Please fill all fields");
    }
  });
}


// SIGNUP VALIDATION + CONFETTI
let signupForm = document.getElementById("signupForm");
let signupPass = document.getElementById("signupPass");
let signupConfirm = document.getElementById("signupConfirm");

if(signupForm){
  signupForm.addEventListener("submit", function(e){
    let name = signupForm.querySelector("input[name='fullname']").value.trim();
    let email = signupForm.querySelector("input[name='email']").value.trim();
    let p1 = signupPass ? signupPass.value.trim() : "";
    let p2 = signupConfirm ? signupConfirm.value.trim() : "";

    if(name === "" || email === "" || p1 === "" || p2 === ""){
      e.preventDefault();
      alert("Please fill all fields");
    }else if(p1 !== p2){
      e.preventDefault();
      alert("Passwords do not match");
    }else{
      // all good → stop actual submit, show confetti
      e.preventDefault();
      startConfetti();
    }
  });
}


// CONTACT FORM VALIDATION
let contactForm = document.querySelector(".contact-form");

if(contactForm){
  contactForm.addEventListener("submit", function(e){
    e.preventDefault();

    let name = contactForm.querySelector("input[name='name']").value.trim();
    let email = contactForm.querySelector("input[name='email']").value.trim();
    let msg = contactForm.querySelector("textarea[name='message']").value.trim();

    if(name === "" || email === "" || msg === ""){
      alert("Please fill all fields");
    }else{
      alert("Message Sent Successfully!");
    }
  });
}


// SHOW / HIDE PASSWORD (LOGIN PAGE)
let loginPass = document.getElementById("loginPass");
let toggleLogin = document.getElementById("showPass");

if(toggleLogin && loginPass){
  toggleLogin.addEventListener("click", function(){
    if(loginPass.type === "password"){
      loginPass.type = "text";
      toggleLogin.innerText = "Hide Password";
    }else{
      loginPass.type = "password";
      toggleLogin.innerText = "Show Password";
    }
  });
}


// SHOW / HIDE PASSWORD (SIGNUP PAGE)
let toggleSignup = document.getElementById("showPassSignup");

if(toggleSignup && signupPass && signupConfirm){
  toggleSignup.addEventListener("click", function(){
    if(signupPass.type === "password"){
      signupPass.type = "text";
      signupConfirm.type = "text";
      toggleSignup.innerText = "Hide Password";
    }else{
      signupPass.type = "password";
      signupConfirm.type = "password";
      toggleSignup.innerText = "Show Password";
    }
  });
}


// RANDOM FOOD SUGGESTION BUTTON
let suggestBtn = document.getElementById("suggestFood");

if(suggestBtn){
  suggestBtn.addEventListener("click", function(){
    let foods = ["Pizza","Burger","Chaat","Chinese","Ice Cream","Momos","Pasta","Biryani","Sandwich"];
    let r = Math.floor(Math.random() * foods.length);
    alert("Aaj try karo: " + foods[r]);
  });
}


// SCROLL TO TOP BUTTON
let topBtn = document.getElementById("topBtn");

if(topBtn){
  window.addEventListener("scroll", function(){
    if(window.scrollY > 200){
      topBtn.style.display = "block";
    }else{
      topBtn.style.display = "none";
    }
  });

  topBtn.addEventListener("click", function(){
    window.scrollTo(0, 0);
  });
}


// CONFETTI FUNCTION AFTER SIGNUP
function startConfetti(){
  let colors = ["#ff4d4d","#ffd633","#66ff99","#66ccff","#ff99ff"];

  for(let i = 0; i < 40; i++){
    let piece = document.createElement("div");
    piece.className = "confetti-piece";

    piece.style.left = Math.random() * 100 + "vw";

    let c = Math.floor(Math.random() * colors.length);
    piece.style.backgroundColor = colors[c];

    document.body.appendChild(piece);

    setTimeout(function(){
      piece.remove();
    }, 1800);
  }

  alert("Account created!");
}


// TYPING EFFECT IN HERO SEARCH BAR
let heroInput = document.querySelector(".hero-input");

if(heroInput){
  let textList = [
    "Khana kha dena he ?",
    "Pizza order kare ?",
    "Burger ya Biryani ?",
    "Kuch meetha ho jaye ?"
  ];

  let textIndex = 0;
  let charIndex = 0;
  let waitSteps = 5;

  setInterval(function(){
    let current = textList[textIndex];

    if(charIndex <= current.length){
      heroInput.placeholder = current.substring(0, charIndex);
      charIndex++;
    }else if(waitSteps > 0){
      waitSteps--;
    }else{
      charIndex = 0;
      waitSteps = 5;
      textIndex++;
      if(textIndex >= textList.length){
        textIndex = 0;
      }
    }
  }, 150);
}
