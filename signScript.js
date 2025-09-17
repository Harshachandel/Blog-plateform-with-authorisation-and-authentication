

const arr = JSON.parse(localStorage.getItem('signStore')) || []

document.querySelector('#signIn_form').addEventListener('submit',(e)=>{
    e.preventDefault()
    

 const sign_name = document.querySelector('#sign_name').value.trim();
  const sign_email = document.querySelector('#sign_email').value.trim();
  const sign_password = document.querySelector('#sign_password').value.trim();
  const signIn_check = document.querySelector('#signIn_check').checked;

  // --- VALIDATION START ---

  // Name validation

    //Reset the error : --  
    document.querySelector('#name_error').innerHTML = "";
    document.querySelector('#email_error').innerHTML = "";
    document.querySelector('#password_error').innerHTML = "";
    document.querySelector('#check_error').innerHTML = "";

      let hasError = false;

  if (sign_name === "" || !/^[A-Za-z\s]+$/.test(sign_name)) {
    document.querySelector('#name_error').innerHTML = "Please enter a valid name (alphabets only)."
     hasError = true;
  }

  // Email validation
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(sign_email) || sign_email === "") {
    document.querySelector('#email_error').innerHTML = "Please enter a valid email address."
     hasError = true;
  }

  // Password validation
  if (sign_password.length < 6 || sign_password==="") {
    document.querySelector('#password_error').innerHTML = "Password must be at least 6 characters long."
     hasError = true;
  }

  // Checkbox validation
  if (!signIn_check) {
    document.querySelector('#check_error').innerHTML = "Required *";  
     hasError = true;
  }

  if (hasError) return;

const arr = JSON.parse(localStorage.getItem('signStore')) || []
  
const already_exists = arr.find((ele)=>{
  return ele.sign_email === sign_email 
})


if(already_exists){
  alert("Sorry ! Id already exists 🙄")
  return 
}else{

const arr = JSON.parse(localStorage.getItem('signStore')) || []
const id = Date.now()

const newInfo = {
    id,sign_name,sign_email,sign_password
}

arr.push(newInfo)
console.log(arr)

localStorage.setItem('signStore',JSON.stringify(arr))
document.querySelector('#signIn_form').reset()
alert("Sign-In Successfully !")

// window.open("signUp_form.html", "_blank");

}


})

