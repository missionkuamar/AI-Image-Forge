// src/data/exercisesData.js
export const exercisesList = [
  {
    id: 1,
    name: "Push-Up Power",
    bodyPart: "chest",
    target: "pectorals",
    equipment: "body weight",
    gifUrl: "https://media4.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif",
    description: "Push-ups are a fundamental upper body exercise that builds chest, shoulder, and tricep strength while engaging your core."
  },
  {
    id: 2,
    name: "Deep Squat Flow",
    bodyPart: "legs",
    target: "quadriceps",
    equipment: "body weight",
    gifUrl: "https://media2.giphy.com/media/l0MYEqEzwymFC8jpu/giphy.gif",
    description: "Squats target your entire lower body, improving mobility, strength, and athletic performance."
  },
  {
    id: 3,
    name: "Lat Pulldown Pro",
    bodyPart: "back",
    target: "lats",
    equipment: "cable",
    gifUrl: "https://media1.giphy.com/media/3o7abB6VJtA4Qk7KqA/giphy.gif",
    description: "Lat pulldowns build a wide, strong back and improve posture."
  },
  {
    id: 4,
    name: "Shoulder Press MAX",
    bodyPart: "shoulders",
    target: "deltoids",
    equipment: "dumbbell",
    gifUrl: "https://media3.giphy.com/media/3o7abB0nzL4fqfE8Z2/giphy.gif",
    description: "Overhead presses develop powerful shoulders and core stability."
  },
  {
    id: 5,
    name: "Bicep Curl Fury",
    bodyPart: "arms",
    target: "biceps",
    equipment: "dumbbell",
    gifUrl: "https://media0.giphy.com/media/l0MYt5jH6gkTWtN5W/giphy.gif",
    description: "Bicep curls isolate and grow your arm muscles effectively."
  },
  {
    id: 6,
    name: "Tricep Dip Destroyer",
    bodyPart: "arms",
    target: "triceps",
    equipment: "parallel bars",
    gifUrl: "https://media2.giphy.com/media/3o7abB0nzL4fqfE8Z2/giphy.gif",
    description: "Tricep dips target the back of your arms for complete arm development."
  },
  {
    id: 7,
    name: "Deadlift Dynasty",
    bodyPart: "back",
    target: "hamstrings",
    equipment: "barbell",
    gifUrl: "https://media4.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif",
    description: "Deadlifts are the king of full-body strength exercises."
  },
  {
    id: 8,
    name: "Leg Press Monster",
    bodyPart: "legs",
    target: "glutes",
    equipment: "machine",
    gifUrl: "https://media1.giphy.com/media/3o7abB6VJtA4Qk7KqA/giphy.gif",
    description: "Leg press safely builds massive leg strength."
  },
  {
    id: 9,
    name: "Plank Warrior",
    bodyPart: "chest",
    target: "abs",
    equipment: "body weight",
    gifUrl: "https://media3.giphy.com/media/3o7abB0nzL4fqfE8Z2/giphy.gif",
    description: "Planks build incredible core endurance and stability."
  },
  {
    id: 10,
    name: "Lunge Explosion",
    bodyPart: "legs",
    target: "glutes",
    equipment: "body weight",
    gifUrl: "https://media0.giphy.com/media/l0MYt5jH6gkTWtN5W/giphy.gif",
    description: "Lunges improve balance and leg strength dynamically."
  },
  {
    id: 11,
    name: "Chest Fly Burn",
    bodyPart: "chest",
    target: "pectorals",
    equipment: "dumbbell",
    gifUrl: "https://media2.giphy.com/media/3o7abB06u9bNzA8LC8/giphy.gif",
    description: "Chest flies stretch and contract the chest muscles."
  },
  {
    id: 12,
    name: "Pull-Up King",
    bodyPart: "back",
    target: "lats",
    equipment: "pull-up bar",
    gifUrl: "https://media1.giphy.com/media/3o7abB6VJtA4Qk7KqA/giphy.gif",
    description: "Pull-ups are the ultimate test of relative upper body strength."
  }
];

export const bodyPartsList = ['all', 'back', 'chest', 'legs', 'shoulders', 'arms'];

export const getExercisesByBodyPart = (bodyPart) => {
  if (bodyPart === 'all') return exercisesList;
  return exercisesList.filter(ex => ex.bodyPart === bodyPart);
};

export const getExerciseById = (id) => {
  return exercisesList.find(ex => ex.id === parseInt(id));
};