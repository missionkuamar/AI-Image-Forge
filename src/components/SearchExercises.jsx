// src/components/SearchExercises.jsx
import React, { useState, useEffect } from 'react';
import { bodyPartsList } from '../data/exercisesData';
import HorizontalScrollbar from './HorizontalScrollbar';

const SearchExercises = ({ setBodyPart, bodyPart, onSearch }) => {
  const [searchInput, setSearchInput] = useState('');

  const handleSearch = () => {
    if (searchInput.trim()) {
      onSearch(searchInput);
      setTimeout(() => {
        document.getElementById('exercises')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    }
  };

  return (
    <section className="flex flex-col items-center mt-8 px-5">
      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-center text-dark-charcoal mb-8">
        Awesome Exercises You <br /> Should Know
      </h2>
      
      <div className="relative w-full max-w-3xl mb-10">
        <input
          type="text"
          placeholder="Search by name, body part, or equipment..."
          value={searchInput}
          onChange={(e) => setSearchInput(e.target.value)}
          onKeyPress={(e) => e.key === 'Enter' && handleSearch()}
          className="w-full px-6 py-4 pr-32 rounded-full border border-gray-200 focus:outline-none focus:border-primary-red shadow-sm"
        />
        <button
          onClick={handleSearch}
          className="absolute right-1 top-1 bg-primary-red text-white px-6 py-3 rounded-full font-semibold hover:bg-red-600 transition"
        >
          Search
        </button>
      </div>
      
      <div className="w-full overflow-x-auto pb-4">
        <HorizontalScrollbar 
          data={bodyPartsList} 
          bodyPart={bodyPart} 
          setBodyPart={setBodyPart}
          isBodyParts={true}
        />
      </div>
    </section>
  );
};

export default SearchExercises;