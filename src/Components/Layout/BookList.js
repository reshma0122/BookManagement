import React, { useState, useEffect } from 'react';
import axios from 'axios';
import { Link } from 'react-router-dom';
import './BookList.css';

function BookList() {
  const [books, setBooks] = useState([]);

  useEffect(() => {
    const fetchBooks = async () => {
      const response = await axios.get('http://localhost:8081/api/books');
      setBooks(response.data);
      // console.log('Books fetched:', response.data);
    };
    fetchBooks();
  }, []);

  return (
    <div style={{ padding: '10px' }}>
      <h1>All Book</h1>
      <div className="book-list-grid">
        {books.map(b => (
          <div key={b.id} className="book-card">
            <Link to={`/books/${b.id}`} className="book-title"><h2>{b.title}</h2></Link>
            <p><b>Author: </b>{b.author ? b.author : 'Unknown'}</p>
            <p><b>Published Date: </b>{b.publicationDate}</p>
          </div>
        ))}
      </div>
    </div>

  );
}

export default BookList;