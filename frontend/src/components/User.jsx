import React, { useState } from "react";
import "./User.css";
import mail from "../assets/mail.png";
import user from "../assets/user.png";
import password from "../assets/password.png";
import { useNavigate } from "react-router-dom";
import Swal from "sweetalert2";

const User = () => {
  const [action, setAction] = useState("SIGN UP");
  const [formData, setFormData] = useState({ name: "", email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  // Handle input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle form submit
  const handleSubmit = async () => {
    const url =
      action === "SIGN UP"
        ? "http://localhost:4000/api/user/register"
        : "http://localhost:4000/api/user/login";

    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await res.json();

      if (data.success) {
        if (action === "SIGN UP") {
          Swal.fire({
            
            
  title: "Registration Successful 🎉",
            text: "Your account has been created. Please log in!",
            icon: "success",
  iconColor: "#00ff1aff",
  background: "linear-gradient(135deg, #000000ff, #d575deff)", 
  color: "#ffffff",
  width: "300px", 
  padding: "0.5em",
  confirmButtonColor: "#4CAF50",
  confirmButtonText: "Okay",
 
  showClass: {
    popup: "animate__animated animate__zoomIn",
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown",
  },
  customClass: {
    popup: "custom-popup",
    title: "custom-title",
    htmlContainer: "custom-text",
    confirmButton: "custom-btn",
  },


          }).then(() => {
            setAction("LOG IN");
          });
          setAction("LOG IN");
        } else {
          localStorage.setItem("token", data.token);
          localStorage.setItem(
            "user",
            JSON.stringify({ name: data.name || "Player", email: formData.email })
          );
          navigate("/"); 
        }
      } else {
        Swal.fire({
        title: "Oops 🤔",
  text: data.message || "Something went wrong!",
  icon: "error",
  iconColor: "#ff0000ff",
  background: "linear-gradient(135deg, #000000ff, #d575deff)", 
  color: "#ffffff",
  width: "300px", 
  padding: "0.5em",
 confirmButtonColor: "#e74c3c",
  confirmButtonText: "Okay",
  
  showClass: {
    popup: "animate__animated animate__zoomIn",
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown",
  },
  customClass: {
    popup: "custom-popup",
    title: "custom-title",
    htmlContainer: "custom-text",
    confirmButton: "custom-btn",
  },
});
      }
    } catch (error) {
   Swal.fire({
  title: "⚠️ Server Error",
  text: "Please try again later.",
  icon: "warning",
  iconColor: "#ffcc00",
  background: "linear-gradient(135deg, #000000ff, #d575deff)", 
  color: "#ffffff",
  width: "300px", 
  padding: "0.5em",
  confirmButtonColor: "#ff8c00",
  confirmButtonText: "Okay",
  
  showClass: {
    popup: "animate__animated animate__zoomIn",
  },
  hideClass: {
    popup: "animate__animated animate__fadeOutDown",
  },
  customClass: {
    popup: "custom-popup",
    title: "custom-title",
    htmlContainer: "custom-text",
    confirmButton: "custom-btn",
  },
});
    }
  };

  return (
    <div className="user-wrapper">
      <div className="container">
        <div className="header">
          <div className="text">{action}</div>
          <div className="underline"></div>
        </div>

        <div className="inputs">
          {action === "LOG IN" ? null : (
            <div className="input">
              <img src={user} alt="" />
              <input
                type="text"
                name="name"
                placeholder="Name"
                autoComplete="off"
                onChange={handleChange}
              />
            </div>
          )}

          <div className="input">
            <img src={mail} alt="" />
            <input
              type="email"
              name="email"
              placeholder="E-mail"
              autoComplete="off"
              onChange={handleChange}
            />
          </div>

          <div className="input">
            <img src={password} alt="" />
            <input
              type="password"
              name="password"
              placeholder="Password"
              autoComplete="off"
              onChange={handleChange}
            />
          </div>
        </div>

        {error && <p className="error-message">{error}</p>}

        {action === "SIGN UP" ? null : (
          <div className="forgot-password">
            Forgot Password? <span>Click Here!</span>
          </div>
        )}

        <div className="submit-container">
          <div
            className={action === "LOG IN" ? "submit gray" : "submit"}
            onClick={() => {
              if (action === "SIGN UP") handleSubmit();
              else setAction("SIGN UP");
            }}
          >
           Sign Up
          </div>

          <div
            className={action === "SIGN UP" ? "submit gray" : "submit"}
            onClick={() => {
              if (action === "LOG IN") handleSubmit();
              else setAction("LOG IN");
            }}
          >
            Log In
          </div>
        </div>
      </div>
    </div>
  );
};

export default User;
