import React, { useContext } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import Navbar from './Components/Layout/Navbar';
import RegisterForm from './Components/User/RegisterForm';
import Login from './Components/User/Login';
import BookList from './Components/Layout/BookList';
import BookDetails from './Components/Layout/BookDetails';
import { UserAuth } from './Components/User/UserAuth'; 
import AddBook from './Components/Layout/AddBook';
import EditBook from './Components/Layout/EditBook';
import './App.css';

function App() {
  const { user } = useContext(UserAuth); 
  return (
    <>
      <Navbar />
      <div className="container">
        <Routes>
          <Route path="/" element={<Navigate to="/books" />} />
          <Route path="/register" element={<RegisterForm />} />
          <Route path="/login" element={<Login />} />
          <Route path="/books" element={<BookList />} />
          <Route path="/books/:id" element={<BookDetails />} />
          <Route path="/add" element={<AddBook user={user} />} /> 
          <Route path="/edit/:id" element={<EditBook edit user={user} />} />
        </Routes>
      </div>
    </>
  );
}

export default App;