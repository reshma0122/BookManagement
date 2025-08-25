import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

function EditBook({ user }) {
  const [form, setForm] = useState({
    title: '', author: '', genre: '', publicationDate: '', description: ''
  });
  const { id } = useParams();
  const nav = useNavigate();

  useEffect(() => {
    if (!user) {
      nav('/login');
      return;
    }
    if (id) {
      const fetchBook = async () => {
        const response = await axios.get(`http://localhost:8081/api/books/${id}`);
        setForm(response.data);
      };
      fetchBook();
    }
  }, [user, id, nav]);

  const handleChange = e => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async e => {
    e.preventDefault();
    if (!user || !user.data.id) {
      alert('User not found. Please login.');
      return;
    }
    try {
      await axios.put(`http://localhost:8081/api/books/${id}`, form);
      alert('Book updated successfully!');
      nav('/books');
    } catch (err) {
      alert('Error: ' + (err.response?.data?.message || err.message));
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input name="title" value={form.title} onChange={handleChange} placeholder="Title" required />
      <input name="author" value={form.author} onChange={handleChange} placeholder="Author" required />
      <input name="genre" value={form.genre} onChange={handleChange} placeholder="Genre" required />
      <input name="publicationDate" type="date" value={form.publicationDate} onChange={handleChange} required />
      <textarea name="description" value={form.description} onChange={handleChange} placeholder="Description" />
      <button type="submit">Update Book</button>
    </form>
  );
}

export default EditBook;