import React, { useState, useContext } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { UserAuth } from './UserAuth';

function RegisterForm() {
  const [form, setForm] = useState({ username:'', email:'', password:'' });
  const [errors, setErrors] = useState({});
  const [error, setError] = useState('');
  const { login } = useContext(UserAuth);
  const nav = useNavigate();

  let validateForm = () => {
    let tempErro = {};
    let {username,email, password } = form;

    if (!username.trim())
      tempErro.username = "Username is required";

    const passwordRegx = /^(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/;

    if (!password.trim())
      tempErro.password = "Password is required";
    else if (!passwordRegx.test(password))
      tempErro.password = "Password must include uppercase letter, number and special character";

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email)
      tempErro.email = "Email is required";
    else if(!emailRegex.test(email))
      tempErro.email = "Invalid Email Format";

    setErrors(tempErro);

    return Object.keys(tempErro).length === 0;
  }

  const handleChange = e => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async e => {
    e.preventDefault();
    if (!validateForm()) return;
    try {
      const { cfmPassword, ...submitForm } = form;
      const res = await axios.post('http://localhost:8081/api/auth/register', submitForm);
      login(res.data);
      alert('Registration successful!');
      nav('/books');
    } catch (err) {
      setError(err.response?.data?.message || 'Error');
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      {error && <p>{error}</p>}
      <input name="username" value={form.username} onChange={handleChange} placeholder="Username" required />
      {errors.username && <span style={{ color: 'red' }}>{errors.username}</span>}
      <input name="email" value={form.email} onChange={handleChange} placeholder="Email" required />
      {errors.email && <span style={{ color: 'red' }}>{errors.email}</span>}
      <input name="password" type="password" value={form.password} onChange={handleChange} placeholder="Password" required />
      {errors.password && <span style={{ color: 'red' }}>{errors.password}</span>}
      <button type="submit">Register</button>
    </form>
  );
}

export default RegisterForm;