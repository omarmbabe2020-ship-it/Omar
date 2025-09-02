// لما المستخدم يضغط على زرار "Sign In"
document.addEventListener("DOMContentLoaded", () => {
  const signInBtn = document.querySelector("#links-bar a:last-child"); // زرار Sign In
  const signInForm = document.createElement("div");

  // إنشاء الفورم داخل div
  signInForm.innerHTML = `
    <div id="overlay" style="
      position: fixed; 
      top: 0; left: 0; 
      width: 100%; height: 100%; 
      background: rgba(0,0,0,0.7); 
      display: flex; 
      justify-content: center; 
      align-items: center;">
      
      <div style="
        background: #B800EC; 
        padding: 20px; 
        border-radius: 12px; 
        width: 300px; 
        text-align: center;
        position: relative;">
        
        <h2>Sign In</h2>
        <input type="text" id="username" placeholder="Username" style="width:90%; padding:8px; margin:5px;"><br>
        <input type="password" id="password" placeholder="Password" style="width:90%; padding:8px; margin:5px;"><br>
        <button id="loginBtn" style="margin-top:10px; padding:8px 20px; cursor:pointer;">Login</button>
        <br>
        <button id="closeBtn" style="margin-top:10px; background:red; color:white; padding:5px 10px; cursor:pointer;">Close</button>
      </div>
    </div>
  `;

  // لما ندوس على زرار Sign In
  signInBtn.addEventListener("click", (e) => {
    e.preventDefault();
    document.body.appendChild(signInForm);
    
    // زرار الإغلاق
    document.getElementById("closeBtn").addEventListener("click", () => {
      signInForm.remove();
    });

    // زرار تسجيل الدخول
    document.getElementById("loginBtn").addEventListener("click", () => {
      const username = document.getElementById("username").value;
      const password = document.getElementById("password").value;

      if(username === "admin" && password === "1234") {
        alert("صلي على الحبيب");
        signInForm.remove();
      } else {
        alert("❌ Wrong username or password");
      }
    });
  });
});


