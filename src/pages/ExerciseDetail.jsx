// src/pages/ExerciseDetail.jsx
import React, { useEffect, useState } from 'react';
import { useParams } from 'react-router-dom';
import { getExerciseById, exercisesList } from '../data/exercisesData';
import { getVideosForExercise } from '../data/videosData';
import Detail from '../components/Detail';
import ExerciseVideos from '../components/ExerciseVideos';
import SimilarExercises from '../components/SimilarExercises';
import Loader from '../components/Loader';

const ExerciseDetail = () => {
  const { id } = useParams();
  const [exercise, setExercise] = useState(null);
  const [videos, setVideos] = useState([]);
  const [similarTarget, setSimilarTarget] = useState([]);
  const [similarEquipment, setSimilarEquipment] = useState([]);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    window.scrollTo(0, 0);
    setLoading(true);
    
    setTimeout(() => {
      const found = getExerciseById(id);
      if (found) {
        setExercise(found);
        setVideos(getVideosForExercise(found.name));
        
        const sameTarget = exercisesList.filter(ex => ex.target === found.target && ex.id !== found.id);
        const sameEquipment = exercisesList.filter(ex => ex.equipment === found.equipment && ex.id !== found.id);
        setSimilarTarget(sameTarget.slice(0, 10));
        setSimilarEquipment(sameEquipment.slice(0, 10));
      }
      setLoading(false);
    }, 300);
  }, [id]);
  
  if (loading) return <Loader />;
  if (!exercise) return <div className="text-center py-20">Exercise not found</div>;
  
  return (
    <div className="pt-16">
      <Detail exerciseDetail={exercise} />
      <ExerciseVideos videos={videos} name={exercise.name} />
      <SimilarExercises 
        targetExercises={similarTarget}
        equipmentExercises={similarEquipment}
      />
    </div>
  );
};

export default ExerciseDetail;