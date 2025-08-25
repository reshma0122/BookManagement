import React, { useState, useEffect, useContext } from 'react';
import axios from 'axios';
import { useParams, useNavigate } from 'react-router-dom';
import { UserAuth } from '../User/UserAuth';

function BookDetails() {
  const { id } = useParams();
  const [book, setBook] = useState(null);
  const { user } = useContext(UserAuth);
  const nav = useNavigate();
    
useEffect(() => {
  const getres = async () => {
    const response = await axios.get(`http://localhost:8081/api/books/${id}`);
    setBook(response.data);
  };
  getres();
  // console.log('Book details:', book);

}, [id]);

  const handleEdit = () => {
    if (user && user.data.id === book.user?.id) {
      nav(`/edit/${id}`);
    };
  };

  const handleDelete = async () => {
    await axios.delete(`http://localhost:8081/api/books/${id}`);
    alert('Book deleted successfully!');
    nav('/books');
  };

  if (!book) return <div>Loading…</div>;
  
  return (
    
    <div className="book-card">
      <h2>{book.title}</h2>
      <p><strong>Author: </strong> {book.author}</p>
      <p><strong>Genre: </strong> {book.genre}</p>
      <p>{book.description}</p>
      {user && user.data.id === book.user?.id && (
        <div className="book-actions">
          <button onClick={handleEdit}>Update</button>
          <button onClick={handleDelete}>Delete</button>
        </div>
      )}
    </div>
  );
}

export default BookDetails;
