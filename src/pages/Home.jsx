// src/pages/Home.jsx
import React from 'react';
import HeroBanner from '../components/HeroBanner';
import SearchExercises from '../components/SearchExercises';
import Exercises from '../components/Exercises';
import { useExercises } from '../hooks/useExercises';

const Home = () => {
  const { exercises, bodyPart, setBodyPart, loading, searchExercises } = useExercises();
  
  return (
    <main>
      <HeroBanner />
      <SearchExercises 
        setBodyPart={setBodyPart}
        bodyPart={bodyPart}
        onSearch={searchExercises}
      />
      <Exercises exercises={exercises} loading={loading} />
    </main>
  );
};

export default Home;