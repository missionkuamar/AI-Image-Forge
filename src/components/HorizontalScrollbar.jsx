// src/components/HorizontalScrollbar.jsx
import React from 'react';
import BodyPart from './BodyPart';
import ExerciseCard from './ExerciseCard';

const HorizontalScrollbar = ({ data, bodyPart, setBodyPart, isBodyParts, exercises }) => {
  return (
    <div className="flex gap-8 overflow-x-auto scrollbar-hide pb-4 px-2">
      {data.map((item) => (
        <div key={item.id || item} className="flex-shrink-0">
          {isBodyParts ? (
            <BodyPart item={item} setBodyPart={setBodyPart} bodyPart={bodyPart} />
          ) : (
            <ExerciseCard exercise={item} />
          )}
        </div>
      ))}
    </div>
  );
};

export default HorizontalScrollbar;