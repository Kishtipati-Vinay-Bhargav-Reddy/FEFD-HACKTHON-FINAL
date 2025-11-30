import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { nanoid } from 'nanoid';
import { bookData as initialData } from '../../utils/mockData';

const AddBooks = () => {
  const [bookData, setBookData] = useState({ title:'', author:'', type:'non_fiction', description:'', image:''});
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    const { name, value } = e.target;
    setBookData(prev => ({ ...prev, [name]: value }));
  }

  const handleSubmit = (e) => {
    e.preventDefault();
    const { title, author, description } = bookData;
    if (!title || !author || !description) {
      setError('Please fill required fields: title, author, description');
      return;
    }
    // load existing books from localStorage or use mockData
    const stored = localStorage.getItem('books');
    const books = stored ? JSON.parse(stored) : initialData.slice();
    const newBook = {
      id: nanoid(),
      title: bookData.title,
      author: bookData.author,
      type: bookData.type || 'non_fiction',
      description: bookData.description,
      img: bookData.image || '/assets/ScienceBooks/scienceBook1.jpg',
      rating: '4.0',
      isNew: true
    };
    books.unshift(newBook);
    localStorage.setItem('books', JSON.stringify(books));
    alert('Book added successfully');
    navigate('/browsebook');
  }

  return (
    <div className="max-w-2xl mx-auto p-4">
      <h1 className="text-2xl font-bold mb-4">Add New Book</h1>
      {error && <div className="mb-3 text-red-600">{error}</div>}
      <form onSubmit={handleSubmit} className="flex flex-col gap-3">
        <input name="title" placeholder="Title" value={bookData.title} onChange={handleChange} className="p-2 border rounded" />
        <input name="author" placeholder="Author" value={bookData.author} onChange={handleChange} className="p-2 border rounded" />
        <select name="type" value={bookData.type} onChange={handleChange} className="p-2 border rounded">
          <option value="non_fiction">Non Fiction</option>
          <option value="fantacy">Fantasy</option>
          <option value="science">Science</option>
        </select>
        <textarea name="description" placeholder="Description" value={bookData.description} onChange={handleChange} className="p-2 border rounded" rows={4} />
        <input name="image" placeholder="Image path (optional)" value={bookData.image} onChange={handleChange} className="p-2 border rounded" />
        <button className="bg-black text-white px-4 py-2 rounded" type="submit">Add Book</button>
      </form>
    </div>
  )
}

export default AddBooks;