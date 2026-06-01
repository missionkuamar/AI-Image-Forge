// src/data/videosData.js
export const getVideosForExercise = (exerciseName) => {
  const videoLibrary = {
    'Push-Up Power': [
      { videoId: 'IODxDxX7oi4', title: 'Perfect Push Up Technique', channelName: 'Calisthenics King' },
      { videoId: 'j0DfZ5mPvL4', title: '100 Push Ups a Day Challenge', channelName: 'Fitness Freak' },
      { videoId: 'eK0ZbR7YqW8', title: 'Push Up Variations for Mass', channelName: 'Bodyweight Master' }
    ],
    'Deep Squat Flow': [
      { videoId: 'aclHkVaku9U', title: 'Squat Form Guide', channelName: 'Squat University' },
      { videoId: 'uI1vJ5nXrE0', title: 'How to Deep Squat Safely', channelName: 'Mobility WOD' },
      { videoId: 'BsB8fR9qWp4', title: 'Squat Progression', channelName: 'Athlean X' }
    ]
  };
  
  const defaultVideos = [
    { videoId: 'IODxDxX7oi4', title: `Best ${exerciseName} Tutorial`, channelName: 'Elite Fitness' },
    { videoId: 'j0DfZ5mPvL4', title: 'Advanced Exercise Guide', channelName: 'Pro Athlete' },
    { videoId: 'eK0ZbR7YqW8', title: 'Home Workout Version', channelName: 'Home Fitness' }
  ];
  
  return videoLibrary[exerciseName] || defaultVideos;
};