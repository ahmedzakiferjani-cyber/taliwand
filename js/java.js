const toogle=document.getElementById("ThemeToggle");
const icon=document.getElementById("Icon");
if (localStorage.getItem("theme")=="dark") {
    document.documentElement.classList.toggle("dark");
    icon.classList.replace("fa-moon" , "fa-sun");
    
}
toogle.addEventListener("click",function () {
    document.documentElement.classList.toggle("dark");
    const isDark=document.documentElement.classList.contains("dark")
    if(isDark){
        icon.classList.replace("fa-moon" , "fa-sun");
        localStorage.setItem("theme" , "dark")
    }else{
        icon.classList.replace("fa-sun" , "fa-moon");
        localStorage.setItem("theme" , "light")
        
    }

    // icon.classList.toggle("fa-sun");
    // icon.classList.toggle("fa-moon");
})

let count=0;
const p1=document.getElementById("p1");
const p2=document.getElementById("p2");
const p3=document.getElementById("p3");
const p4=document.getElementById("p4");
const p5=document.getElementById("p5");
const pp=document.getElementById("pp");
const form=document.getElementById("form");
const btn=document.getElementById("btn");
// form.addEventListener("submit",function(e){
//     e.preventDefault()
//     const nam1=document.getElementById("name1").value;
//     const nam2=document.getElementById("name2").value;
//     const mail=document.getElementById("email").value;
//     const pho=document.getElementById("phone").value;
//     const sub=document.getElementById("sub").value;
//      let det=true
//     if (nam1.length>=10) {
//         p1.innerText="Please enter your first name"    
//         det=false
//     }
//     else {
//         p1.innerText ="First name is valid";
//         p1.style.color = "red";
//         det=false
//     }
//     if (nam2.length>=10) {
//         p2.innerText="Last name is required."
//         det=false
//     }else {
//         p2.innerText = "Valid last name";
//         p2.style.color = "red";
//         det=false
//     }
//     if (mail.includes("@") && mail.includes(".") && mail.length > 5) {
//         p3.innerText = "Valid email address";
//         p3.style.color = "green";
//         det=false
//     } else {
//         p3.innerText = "Please include an '@' and a dot (.) in your email";
//         p3.style.color = "red";
//         det=false
//     }
//     if (sub.length === 0) {
//         p5.innerText = "Please enter a subject";
//         p5.style.color = "red";
//         det=false
        
//     }else{
//         p5.innerText= "Message sent successfully!";
//         p5.style.color = "green";
//         det=false
//     }
    
//     if (pho === "" || pho.length > 11) {
//         p4.innerText = "Please enter a phone number (up to 11 digits).";
//         p4.style.color = "red";
//         det=false
//         // return;
//     } else {
//         console.log("in else");
//         p4.innerText = "Valid phone number.";
//         p4.style.color = "green";
//         det=false
//     }
//     if(det){
//         pp.innerText="true"
//     }else{
//         count+=1
//         if(count>=3){
//             nam1.disabled=
//         }
//     }
   
// });
// // let goubal=0


form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name1Input = document.getElementById("name1");
  const name2Input = document.getElementById("name2");
  const emailInput = document.getElementById("email");
  const phoneInput = document.getElementById("phone");
  const subInput = document.getElementById("sub");

  const nam1 = name1Input.value.trim();
  const nam2 = name2Input.value.trim();
  const mail = emailInput.value.trim();
  const pho = phoneInput.value.trim();
  const sub = subInput.value.trim();

  let det = true;

  if (nam1.length === 0) {
    p1.innerText = "Please enter your first name";
    p1.style.color = "red";
    det = false;
  } else if (nam1.length >= 10) {
    p1.innerText = "First name must be less than 10 characters";
    p1.style.color = "red";
    det = false;
  } else {
    p1.innerText = "First name is valid";
    p1.style.color = "green";
  }

  if (nam2.length === 0) {
    p2.innerText = "Last name is required.";
    p2.style.color = "red";
    det = false;
  } else if (nam2.length >= 10) {
    p2.innerText = "Last name must be less than 10 characters";
    p2.style.color = "red";
    det = false;
  } else {
    p2.innerText = "Valid last name";
    p2.style.color = "green";
  }

  if (mail.includes("@") && mail.includes(".") && mail.length > 5) {
    p3.innerText = "Valid email address";
    p3.style.color = "green";
  } else {
    p3.innerText = "Please include an '@' and a dot (.) in your email";
    p3.style.color = "red";
    det = false;
  }

  if (pho === "" || pho.length > 11) {
    p4.innerText = "Please enter a phone number (up to 11 digits).";
    p4.style.color = "red";
    det = false;
  } else {
    p4.innerText = "Valid phone number.";
    p4.style.color = "green";
  }

  if (sub.length === 0) {
    p5.innerText = "Please enter a subject";
    p5.style.color = "red";
    det = false;
  } else {
    p5.innerText = "Subject looks good";
    p5.style.color = "green";
  }

  if (det) {
    pp.innerText = "Form is valid!";
    pp.style.color = "green";
  } else {
    count += 1;
    if (count >= 3) {
      name1Input.disabled = true; 
       name2Input.disabled = true;
       emailInput.disabled = true;
       phoneInput.disabled = true;
       subInput.disabled = true;
    }
  }
});
