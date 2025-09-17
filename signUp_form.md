  <div class="login-card">
    <h2>Sign Up</h2>
    <form id="logIn_form">
      <div id="main_signup_div">
        <div class="input-group">
        <input type="email" id="userMail" name="userMail" required placeholder=" ">
        <label for="username">Email Id</label>
      </div>
      <div class="input-group">
        <input type="password" id="password" name="password" required placeholder=" ">
        <label for="password">Password</label>
      </div>

      <!-- Forget Password link -->
      <div class="extra-links">
        <a href="#"  id="forgotLink">Forget Password?</a>
      </div>
      <button type="submit" class="btn">Sign Up</button>
      <a href="./signIn.html" class="btn signin-btn">Sign In</a>
      </div>

      <!-- Hidden Forgot Password Form -->
<div id="forgotBox" style="display:none; margin-top:20px;">
  <h5>Reset Password</h5>
  <input type="email" id="forgotEmail" class="form-control mb-2" placeholder="Enter your email" required>
  <input type="password" id="newPassword" class="form-control mb-2" placeholder="Enter new password" required>
  <a href="#" id="resetPass" class="btn btn-info w-100">Change Password</a>
</div>

      <!-- Renamed Submit button -->
    </form>

    <!-- Added Sign In button -->
    
  </div>

  <script>


// Show forgot form when link clicked
document.getElementById("forgotLink").addEventListener("click", function(e) {
  e.preventDefault();
  document.getElementById("forgotBox").style.display = "block";
    document.getElementById("main_signup_div").style.display = "none"

});

// Handle reset password
document.getElementById("resetPass").addEventListener("click", function(e) {
  e.preventDefault();

  let email = document.getElementById("forgotEmail").value.trim();
  let newPass = document.getElementById("newPassword").value.trim();

  if (!email || !newPass) {
    alert("⚠️ Please enter both email and new password!");
    return;
  }

  let arr = JSON.parse(localStorage.getItem("signStore")) || [];
  let updated = false;

  arr = arr.map(user => {
    if (user.sign_email === email) {
      updated = true;
      return { ...user, sign_password: newPass };
    }
    return user;
  });

  if (updated) {
    localStorage.setItem("signStore", JSON.stringify(arr));
    alert("✅ Password updated successfully!");
    document.getElementById("forgotBox").style.display = "none"; // hide form after success
    document.getElementById("main_signup_div").style.display = "block"
  } else {
    alert("❌ Email not found!");

  }
});
