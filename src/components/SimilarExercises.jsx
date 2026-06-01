// src/components/SimilarExercises.jsx
import React from 'react';
import HorizontalScrollbar from './HorizontalScrollbar';

const SimilarExercises = ({ targetExercises, equipmentExercises }) => {
  return (
    <div className="px-5 py-8">
      <h2 className="text-2xl sm:text-4xl font-bold text-dark-charcoal mb-6">
        Similar <span className="text-primary-red capitalize">Target Muscle</span> Exercises
      </h2>
      <div className="overflow-x-auto pb-6">
        <HorizontalScrollbar data={targetExercises} isBodyParts={false} exercises={targetExercises} />
      </div>
      
      <h2 className="text-2xl sm:text-4xl font-bold text-dark-charcoal mt-12 mb-6">
        Similar <span className="text-primary-red capitalize">Equipment</span> Exercises
      </h2>
      <div className="overflow-x-auto pb-6">
        <HorizontalScrollbar data={equipmentExercises} isBodyParts={false} exercises={equipmentExercises} />
      </div>
    </div>
  );
};

export default SimilarExercises;