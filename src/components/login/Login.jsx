/*import Button from "@material-ui/core/Button";
import TextField from "@material-ui/core/TextField";
import Dialog from "@material-ui/core/Dialog";
import DialogActions from "@material-ui/core/DialogActions";
import DialogContent from "@material-ui/core/DialogContent";
import DialogTitle from "@material-ui/core/DialogTitle";
import { useEffect, useState } from "react";
import "./Login.css";

function Login(props) {
  const userDataFromStorage =
    JSON.parse(localStorage.getItem("userData")) || {};
  const [open, setOpen] = useState(false);
  const [userData, setUserData] = useState(userDataFromStorage);
  const [emailError, setEmailError] = useState(false);
  const [nameError, setNameError] = useState(false);
  const [passwordError, setPasswordError] = useState(false);

  useEffect(() => {
    localStorage.setItem("userData", JSON.stringify(userData));
  }, [userData]);

  const { signIn } = props;

  const handleClickOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  function handleChange(event) {
    const { name, value } = event.target;
    setUserData((prevInputData) => ({ ...prevInputData, [name]: value }));
  }

  function collectUserData(event) {
    event.preventDefault();

    let valid = true;
    if (!userData.userEmail) {
      setEmailError(true);
      valid = false;
    }
    if (!userData.userName) {
      setNameError(true);
      valid = false;
    }
    if (!userData.userPassword) {
      setPasswordError(true);
      valid = false;
    }

    if (!valid) return;

    // تحقق من بيانات الأدمن الجديدة
    if (
      userData.userEmail === "admin2005@gmail.com" &&
      userData.userName === "admin123" &&
      userData.userPassword === "admin2005"
    ) {
      userData.role = "admin";
    } else {
      userData.role = "user";
    }

    // حفظ البيانات
    setUserData(userData);
    localStorage.setItem("userData", JSON.stringify(userData));

    // نمرر البيانات للأب
    signIn(userData);

    handleClose();
  }

  return (
    <div className="login-user">
      <Dialog
        open={open}
        onClose={handleClose}
        aria-labelledby="form-dialog-title"
      >
        <form autoComplete="off" onSubmit={collectUserData}>
          <DialogTitle id="form-dialog-title">Login</DialogTitle>
          <DialogContent>
            <TextField
              margin="dense"
              id="userName"
              required
              variant="outlined"
              name="userName"
              value={userData.userName || ""}
              onChange={handleChange}
              label="User Name"
              type="text"
              fullWidth
              error={nameError}
            />
            <TextField
              margin="dense"
              id="userEmail"
              required
              variant="outlined"
              name="userEmail"
              value={userData.userEmail || ""}
              onChange={handleChange}
              label="Email Address"
              type="email"
              fullWidth
              error={emailError}
            />
            <TextField
              required
              margin="dense"
              id="userPassword"
              name="userPassword"
              value={userData.userPassword || ""}
              variant="outlined"
              onChange={handleChange}
              label="Password"
              type="password"
              fullWidth
              error={passwordError}
            />
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose} color="primary">
              Cancel
            </Button>
            <Button type="submit" color="primary">
              Login
            </Button>
          </DialogActions>
        </form>
      </Dialog>
      <p onClick={handleClickOpen}>Login</p>
    </div>
  );
}

export default Login;*/

import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = () => {
    // بيانات الأدمن ثابتة
    if (
      email === "admin2005@gmail.com" &&
      name === "admin123" &&
      password === "admin2005"
    ) {
      const adminUser = { userName: "admin123", role: "admin", email };
      localStorage.setItem("userData", JSON.stringify(adminUser));
      navigate("/dashboard");
      return;
    }

    // لو مش أدمن → يعتبر يوزر
    if (email && name && password) {
      const normalUser = { userName: name, role: "user", email };
      localStorage.setItem("userData", JSON.stringify(normalUser));
      navigate("/dashboard");
    } else {
      alert("Please enter all fields!");
    }
  };

  return (
    <div style={{ padding: "50px", textAlign: "center" }}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={{ display: "block", margin: "10px auto", padding: "8px" }}
      />
      <input
        type="text"
        placeholder="User Name"
        value={name}
        onChange={(e) => setName(e.target.value)}
        style={{ display: "block", margin: "10px auto", padding: "8px" }}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={{ display: "block", margin: "10px auto", padding: "8px" }}
      />
      <button
        onClick={handleLogin}
        style={{
          padding: "10px 20px",
          background: "#ee5f73",
          color: "white",
          border: "none",
          cursor: "pointer",
          borderRadius: "4px",
        }}
      >
        Login
      </button>
    </div>
  );
}

export default Login;
