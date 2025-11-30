import React from 'react';
import { useParams } from 'react-router-dom';
import { bookData } from '../utils/mockData';
import BookCard from './BookCard';

const BookPage = () => {
  const { catergory } = useParams();
  const books = bookData.filter(b => b.type === catergory);
  return (
    <div className="p-4">
      <h1 className="text-2xl font-bold mb-4">Category: {catergory}</h1>
      {books.length === 0 ? <p>No books found in this category.</p> :
        <div className="flex flex-wrap gap-4">
          {books.map(b => <BookCard key={b.id} book={b} />)}
        </div>
      }
    </div>
  )
}

export default BookPage;