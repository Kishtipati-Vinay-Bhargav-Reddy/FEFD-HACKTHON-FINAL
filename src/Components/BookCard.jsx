import React from 'react';
import { Link } from 'react-router-dom';

const BookCard = ({ book }) => {
  if (!book) return null;
  return (
    <div className="p-3 border rounded-md w-64 shadow-sm hover:scale-105 transition-transform">
      {book.isNew && <p className="bg-black text-white text-xs px-2 py-1 rounded inline-block">New</p>}
      <img src={book.img} alt={book.title} className="w-full h-40 object-cover mt-2" />
      <h3 className="font-semibold text-base mt-2">{book.title}</h3>
      <p className="text-sm text-gray-600">{book.author}</p>
      <p className="text-sm mt-2">{book.description ? (book.description.substring(0,60) + '...') : ''}</p>
      <div className="flex justify-between items-center mt-3">
        <span className="text-orange-500 font-medium">Ratings {book.rating}</span>
        <Link to={'/book/' + book.id}><button className="bg-black text-white px-3 py-1 rounded">View</button></Link>
      </div>
    </div>
  )
}

export default BookCard;
