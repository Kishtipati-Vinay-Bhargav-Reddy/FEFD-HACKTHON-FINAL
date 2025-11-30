import React from 'react';
import { Link } from 'react-router-dom';
import { bookData } from '../utils/mockData';

const uniq = Array.from(new Set(bookData.map(b => b.type)));

const Categories = () => {
  return (
    <div className="flex gap-3 items-center mb-4">
      <Link to="/"><button className="px-3 py-1 rounded bg-gray-200">All</button></Link>
      {uniq.map(u => (
        <Link key={u} to={'/books/' + u}>
          <button className="px-3 py-1 rounded bg-gray-100 border">{u}</button>
        </Link>
      ))}
    </div>
  )
}

export default Categories;