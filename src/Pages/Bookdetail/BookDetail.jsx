import React from 'react';
import { useParams } from 'react-router-dom';
import { bookData as initial } from '../../utils/mockData';

const BookDetail = () => {
  const { id } = useParams();
  const stored = typeof window !== 'undefined' ? localStorage.getItem('books') : null;
  const books = stored ? JSON.parse(stored) : initial;
  const book = books.find(b => b.id === id);

  if (!book) return <div className="p-4">Book not found.</div>;

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <div className="flex gap-6">
        <img src={book.img} alt={book.title} className="w-48 h-64 object-cover" />
        <div>
          <h1 className="text-2xl font-bold">{book.title}</h1>
          <p className="text-sm text-gray-600">By {book.author}</p>
          <p className="mt-3">{book.description}</p>
          <p className="mt-3 font-medium text-orange-500">Rating: {book.rating}</p>
        </div>
      </div>
    </div>
  )
}

export default BookDetail;