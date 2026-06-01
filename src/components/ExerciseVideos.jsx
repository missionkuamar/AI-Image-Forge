// src/components/ExerciseVideos.jsx
import React from 'react';

const ExerciseVideos = ({ videos, name }) => {
  if (!videos || videos.length === 0) return null;
  
  return (
    <div className="px-5 py-12">
      <h2 className="text-2xl sm:text-4xl font-bold text-dark-charcoal mb-8">
        Watch <span className="text-primary-red capitalize">{name}</span> Exercise Videos
      </h2>
      
      <div className="flex flex-wrap justify-center gap-6">
        {videos.slice(0, 3).map((video, idx) => (
          <a
            key={idx}
            href={`https://www.youtube.com/watch?v=${video.videoId}`}
            target="_blank"
            rel="noopener noreferrer"
            className="exercise-video w-[300px]"
          >
            <img 
              src={`https://img.youtube.com/vi/${video.videoId}/mqdefault.jpg`}
              alt={video.title}
              className="w-full rounded-t-xl"
            />
            <div className="p-3">
              <h4 className="font-bold text-dark-charcoal line-clamp-2">{video.title}</h4>
              <p className="text-sm text-gray-600 mt-1">{video.channelName}</p>
            </div>
          </a>
        ))}
      </div>
    </div>
  );
};

export default ExerciseVideos;