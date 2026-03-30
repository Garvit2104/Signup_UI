import React, { useState } from 'react'

const LoginForm = () => {
    const [isLogin, setIsLogin] = useState(true);
    const [loginData, setLoginData] = useState({
    email: "",
    password: ""
  });

  
  const [signupData, setSignupData] = useState({
    username: "",
    email: "",
    password: "",
    role: ""
  });

   const handleLoginChange = (e) => {
    const { name, value } = e.target;

    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  // 🔹 Handle Signup Input
  const handleSignupChange = (e) => {
    const { name, value } = e.target;

    setSignupData(prev => ({
      ...prev,
      [name]: value
    }));
  };

      // 🔐 Login API
  const handleLogin = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(loginData)
      });

      const data = await response.json();

      if (response.ok) {
        // ✅ Store JWT Token
        localStorage.setItem("token", data.token);

        alert("Login successful");
      } else {
        alert(data.message || "Login failed");
      }

    } catch (error) {
      console.error(error);
    }
  };

  // 📝 Signup API
  const handleSignup = async () => {
    try {
      const response = await fetch("http://localhost:5000/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(signupData)
      });

      const data = await response.json();

      if (response.ok) {
        alert("Signup successful");

        // Switch to login after signup
        setIsLogin(true);
      } else {
        alert(data.message || "Signup failed");
      }

    } catch (error) {
      console.error(error);
    }
  };


  return (
    <div className='container'>
        <div className='form-container'>
            <div className='form-toggle'>
                <button className={isLogin ? 'active' : " "} onClick={()=>setIsLogin(true)}>Login</button>
                <button className={!isLogin ? 'active' : " "} onClick={()=>setIsLogin(false)}> SignUp </button>
            </div>
        {isLogin ? <>
            <div className='form'>
                <h2> Login Form</h2>
                <input type="email" name='email' value={loginData.email} placeholder='UserName' onChange={handleLoginChange} />
                <input type="password" name='password'value={loginData.password} placeholder='Password' onChange={handleLoginChange} />
                <a href='#'> Forget Password </a>
                <button>Login</button>
                <p>Not a Member? <a href='#' onClick={()=>setIsLogin(false)}>SingUp Now</a></p>
            </div>
            </> : <>
            <div className='form'>
            <h2> SignUp Form</h2>
                <input type="text" name='username' value={signupData.username}  placeholder='UserName' onChange={handleSignupChange} />
                <input type="email" name='email'value={signupData.email} placeholder='Email' onChange={handleSignupChange} />
                <input type="password" name='password'value={signupData.password} placeholder='Password' onChange={handleSignupChange} />
                <input type="text" name='role'value={signupData.role} placeholder='User Role' onChange={handleSignupChange} />
                <button>Sign In</button>
                </div>
            </>
            }
        </div>
    </div>
  )
}

export default LoginForm
