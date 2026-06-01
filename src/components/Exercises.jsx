// src/components/Exercises.jsx
import React, { useState } from 'react';
import ExerciseCard from './ExerciseCard';
import Loader from './Loader';

const Exercises = ({ exercises, loading }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const exercisesPerPage = 9;
  
  const indexOfLast = currentPage * exercisesPerPage;
  const indexOfFirst = indexOfLast - exercisesPerPage;
  const currentExercises = exercises.slice(indexOfFirst, indexOfLast);
  const totalPages = Math.ceil(exercises.length / exercisesPerPage);
  
  if (loading) return <Loader />;
  
  if (exercises.length === 0) {
    return (
      <div className="text-center py-20">
        <p className="text-xl text-gray-500">No exercises found. Try a different search!</p>
      </div>
    );
  }
  
  return (
    <section id="exercises" className="px-5 py-12 mt-8">
      <h3 className="text-3xl sm:text-4xl font-bold text-dark-charcoal mb-10">Showing Results</h3>
      
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 justify-items-center">
        {currentExercises.map((exercise) => (
          <ExerciseCard key={exercise.id} exercise={exercise} />
        ))}
      </div>
      
      {totalPages > 1 && (
        <div className="flex justify-center gap-2 mt-12 flex-wrap">
          <button
            onClick={() => setCurrentPage(prev => Math.max(prev - 1, 1))}
            disabled={currentPage === 1}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
          >
            Previous
          </button>
          <span className="px-4 py-2 bg-primary-red text-white rounded-lg">
            Page {currentPage} of {totalPages}
          </span>
          <button
            onClick={() => setCurrentPage(prev => Math.min(prev + 1, totalPages))}
            disabled={currentPage === totalPages}
            className="px-4 py-2 bg-gray-200 rounded-lg disabled:opacity-50 hover:bg-gray-300 transition"
          >
            Next
          </button>
        </div>
      )}
    </section>
  );
};

export default Exercises;