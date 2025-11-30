import React, { useState, useEffect } from 'react';
import Booksdata from '../../Components/Booksdata';
import Searchfield from '../../Components/Searchfield';
import Categories from '../../Components/Categories';
import { bookData as initialBooks } from '../../utils/mockData';

const Books = () => {
  const [inputValue, setInputValue] = useState('');
  const [books, setBooks] = useState([]);

  useEffect(()=>{
    const stored = typeof window !== 'undefined' ? localStorage.getItem('books') : null;
    if (stored) {
      setBooks(JSON.parse(stored));
    } else {
      setBooks(initialBooks);
      if (typeof window !== 'undefined') {
        localStorage.setItem('books', JSON.stringify(initialBooks));
      }
    }
  },[]);

  const handleSearchTxt = (txt) => setInputValue(txt);

  return (
    <div className="p-4">
      <Categories />
      <Searchfield handleText={handleSearchTxt} />
      <Booksdata title={'All Books'} inputValue={inputValue} books={books} />
    </div>
  )
}

export default Books;
