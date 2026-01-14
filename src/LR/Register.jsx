import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate, Navigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import './Register.css';

function Register() {
  const user = JSON.parse(localStorage.getItem("user"));
  if (user) {
    return <Navigate to="/" replace />;
  }

  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const navigate = useNavigate();

  const validateInputs = () => {
    if (!firstName.trim()) {
      toast.error("First Name cannot be empty or spaces only");
      return false;
    }
    if (!lastName.trim()) {
      toast.error("Last Name cannot be empty or spaces only");
      return false;
    }
    if (!/^\d{10}$/.test(phone)) {
      toast.error("Phone number must be exactly 10 digits");
      return false;
    }
    if (password.length < 6) {
      toast.error("Password must be at least 6 characters long");
      return false;
    }
    if (password !== confirmPassword) {
      toast.error("Passwords do not match");
      return false;
    }
    return true;
  };

  const handleRegister = async (e) => {
  e.preventDefault();

  if (!validateInputs()) return;

  try {
    await axios.post("http://127.0.0.1:8000/api/register/", {
      first_name: firstName.trim(),
      last_name: lastName.trim(),
      email: email,
      phone: phone,
      password: password,
      confirmPassword: confirmPassword
    });

    toast.success("Registered successfully!");
    navigate("/login");

  } catch (error) {
    if (error.response && error.response.data) {
      toast.error(JSON.stringify(error.response.data));
    } else {
      toast.error("Server error");
    }
  }
};


  return (
    <div className="register-container">
      <form className="register-form" onSubmit={handleRegister}>
        <h2>Sign Up</h2>
        <input  className="register-input" type="text" placeholder="First Name" value={firstName} required onChange={(e) => setFirstName(e.target.value)}/>
        <input className="register-input" type="text" placeholder="Last Name" value={lastName} required onChange={(e) => setLastName(e.target.value)}/>
        <input className="register-input" type="email" placeholder="Email" value={email} required onChange={(e) => setEmail(e.target.value)}/>
        <input className="register-input" type="tel" placeholder="Phone Number" value={phone} pattern="[0-9]{10}" title="Enter a valid 10-digit phone number"required onChange={(e) => setPhone(e.target.value)}/>
        <input className="register-input" type="password" placeholder="Password (min 6 chars)" value={password} required onChange={(e) => setPassword(e.target.value)} minLength={6}/>
        <input className="register-input" type="password" placeholder="Confirm Password" value={confirmPassword} required onChange={(e) => setConfirmPassword(e.target.value)} minLength={6}/>
        <button className="register-button" type="submit">Sign Up</button>
      </form>
    </div>
  );
}

export default Register;