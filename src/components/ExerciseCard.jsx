// src/components/ExerciseCard.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const ExerciseCard = ({ exercise }) => {
  return (
    <Link to={`/exercise/${exercise.id}`} className="exercise-card w-full max-w-[350px]">
      <img 
        src={exercise.gifUrl} 
        alt={exercise.name} 
        className="w-full h-56 object-cover"
        loading="lazy"
      />
      <div className="p-4">
        <div className="flex gap-2 mb-3 flex-wrap">
          <span className="bg-soft-pink text-primary-red px-3 py-1 rounded-full text-sm font-semibold capitalize">
            {exercise.bodyPart}
          </span>
          <span className="bg-warm-yellow text-dark-charcoal px-3 py-1 rounded-full text-sm font-semibold capitalize">
            {exercise.target}
          </span>
        </div>
        <h4 className="text-lg sm:text-xl font-bold text-dark-charcoal capitalize line-clamp-2">
          {exercise.name}
        </h4>
      </div>
    </Link>
  );
};

export default ExerciseCard;