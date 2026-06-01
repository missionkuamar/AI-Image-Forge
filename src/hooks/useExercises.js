// src/hooks/useExercises.js
import { useState, useEffect } from 'react';
import { exercisesList, getExercisesByBodyPart } from '../data/exercisesData';

export const useExercises = (initialBodyPart = 'all') => {
  const [exercises, setExercises] = useState([]);
  const [filteredExercises, setFilteredExercises] = useState([]);
  const [bodyPart, setBodyPart] = useState(initialBodyPart);
  const [loading, setLoading] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      const allExercises = getExercisesByBodyPart(bodyPart);
      setExercises(allExercises);
      
      if (searchTerm) {
        const searched = allExercises.filter(ex => 
          ex.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ex.bodyPart.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ex.target.toLowerCase().includes(searchTerm.toLowerCase()) ||
          ex.equipment.toLowerCase().includes(searchTerm.toLowerCase())
        );
        setFilteredExercises(searched);
      } else {
        setFilteredExercises(allExercises);
      }
      setLoading(false);
    }, 500);
  }, [bodyPart, searchTerm]);

  const searchExercises = (term) => {
    setSearchTerm(term);
  };

  return {
    exercises: filteredExercises,
    allExercises: exercises,
    bodyPart,
    setBodyPart,
    loading,
    searchExercises,
    searchTerm
  };
};