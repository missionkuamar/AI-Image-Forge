// src/utils/imageGenerator.js
// export const generateMockImages = (prompt, count = 4) => {
//   const images = [];
  
//   // Collection of beautiful, diverse placeholder images that look like AI art
//   const imagePool = [
//     {
//       url: "https://images.unsplash.com/photo-1682695796954-bad0d3f59aff?w=600&h=600&fit=crop",
//       style: "dreamy"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695797221-8164ff1fafc9?w=600&h=600&fit=crop",
//       style: "cinematic"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695796954-bad0d3f59aff?w=600&h=600&fit=crop",
//       style: "ethereal"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682686580391-615b1f32f0c4?w=600&h=600&fit=crop",
//       style: "vibrant"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=600&h=600&fit=crop",
//       style: "surreal"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687220742-aba13b6e50ba?w=600&h=600&fit=crop",
//       style: "mystical"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687220067-dced9a881b56?w=600&h=600&fit=crop",
//       style: "dreamy"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695794947-17061dc284dd?w=600&h=600&fit=crop",
//       style: "artistic"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687221038-404670d09c0b?w=600&h=600&fit=crop",
//       style: "neon"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687220199-d0124f48f95b?w=600&h=600&fit=crop",
//       style: "fantasy"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695795550-a7e0b6f4b9f2?w=600&h=600&fit=crop",
//       style: "watercolor"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695794947-17061dc284dd?w=600&h=600&fit=crop",
//       style: "cosmic"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687221038-404670d09c0b?w=600&h=600&fit=crop",
//       style: "cyberpunk"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687220199-d0124f48f95b?w=600&h=600&fit=crop",
//       style: "surreal"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682695796954-bad0d3f59aff?w=600&h=600&fit=crop",
//       style: "dreamscape"
//     },
//     {
//       url: "https://images.unsplash.com/photo-1682687982501-1e58ab814714?w=600&h=600&fit=crop",
//       style: "abstract"
//     }
//   ];

//   // More diverse image URLs for different styles
//   const styleImages = {
//     forest: "https://images.unsplash.com/photo-1448375240586-882707db888b?w=600&h=600&fit=crop",
//     city: "https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=600&h=600&fit=crop",
//     mountain: "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=600&h=600&fit=crop",
//     ocean: "https://images.unsplash.com/photo-1505118380757-91f5f5632de0?w=600&h=600&fit=crop",
//     space: "https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=600&h=600&fit=crop",
//     portrait: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=600&h=600&fit=crop",
//     animal: "https://images.unsplash.com/photo-1564349683136-77e08dba1ef7?w=600&h=600&fit=crop",
//     flower: "https://images.unsplash.com/photo-1490750967868-88aa4486c946?w=600&h=600&fit=crop",
//     abstract: "https://images.unsplash.com/photo-1541701494587-cb58502866ab?w=600&h=600&fit=crop",
//     galaxy: "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=600&h=600&fit=crop",
//     waterfall: "https://images.unsplash.com/photo-1432405972618-c60b0225b8f9?w=600&h=600&fit=crop",
//     desert: "https://images.unsplash.com/photo-1509316785289-025f5b846b35?w=600&h=600&fit=crop",
//     snow: "https://images.unsplash.com/photo-1483921020237-2ff51e8e4b22?w=600&h=600&fit=crop",
//     japan: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?w=600&h=600&fit=crop",
//     cyberpunk: "https://images.unsplash.com/photo-1546443046-ed1ce6ffd1ab?w=600&h=600&fit=crop"
//   };

//   const styles = ['dreamy', 'vibrant', 'cinematic', 'artistic', 'surreal', 'ethereal', 'mystical', 'fantasy'];
//   const categories = Object.keys(styleImages);
  
//   for (let i = 0; i < count; i++) {
//     const style = styles[Math.floor(Math.random() * styles.length)];
    
//     // Pick image based on prompt keywords or random
//     let imageUrl;
//     const lowerPrompt = prompt.toLowerCase();
    
//     if (lowerPrompt.includes('forest') || lowerPrompt.includes('tree') || lowerPrompt.includes('nature')) {
//       imageUrl = styleImages.forest;
//     } else if (lowerPrompt.includes('city') || lowerPrompt.includes('urban') || lowerPrompt.includes('cyberpunk') || lowerPrompt.includes('neon')) {
//       imageUrl = styleImages.cyberpunk;
//     } else if (lowerPrompt.includes('mountain')) {
//       imageUrl = styleImages.mountain;
//     } else if (lowerPrompt.includes('ocean') || lowerPrompt.includes('sea') || lowerPrompt.includes('water')) {
//       imageUrl = styleImages.ocean;
//     } else if (lowerPrompt.includes('space') || lowerPrompt.includes('galaxy') || lowerPrompt.includes('cosmic')) {
//       imageUrl = styleImages.space;
//     } else if (lowerPrompt.includes('portrait') || lowerPrompt.includes('person') || lowerPrompt.includes('face')) {
//       imageUrl = styleImages.portrait;
//     } else if (lowerPrompt.includes('animal') || lowerPrompt.includes('cat') || lowerPrompt.includes('dog') || lowerPrompt.includes('bird')) {
//       imageUrl = styleImages.animal;
//     } else if (lowerPrompt.includes('flower')) {
//       imageUrl = styleImages.flower;
//     } else if (lowerPrompt.includes('desert')) {
//       imageUrl = styleImages.desert;
//     } else if (lowerPrompt.includes('snow') || lowerPrompt.includes('winter')) {
//       imageUrl = styleImages.snow;
//     } else if (lowerPrompt.includes('japan') || lowerPrompt.includes('temple') || lowerPrompt.includes('cherry')) {
//       imageUrl = styleImages.japan;
//     } else if (lowerPrompt.includes('waterfall')) {
//       imageUrl = styleImages.waterfall;
//     } else {
//       // Random from pool
//       const randomIndex = Math.floor(Math.random() * imagePool.length);
//       imageUrl = imagePool[randomIndex].url;
//     }
    
//     // Add random parameter to prevent caching while keeping same base image
//     const finalUrl = `${imageUrl}?v=${Date.now()}-${i}-${Math.random()}`;
    
//     images.push({
//       id: `${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
//       url: finalUrl,
//       prompt: prompt,
//       style: style,
//       timestamp: new Date().toISOString()
//     });
//   }
  
//   return images;
// };

// Predefined beautiful images for initial load
// src/utils/imageGenerator.js
export const generateMockImages = (prompt, count = 4) => {
  const images = [];
  
  const imageDatabase = [
    {
      url: "https://picsum.photos/id/104/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/106/600/600",
      style: "flower"
    },
    {
      url: "https://picsum.photos/id/107/600/600",
      style: "grass"
    },
    {
      url: "https://picsum.photos/id/116/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/119/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/12/600/600",
      style: "river"
    },
    {
      url: "https://picsum.photos/id/120/600/600",
      style: "fruit"
    },
    {
      url: "https://picsum.photos/id/123/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/124/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/127/600/600",
      style: "flower"
    },
    {
      url: "https://picsum.photos/id/13/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/132/600/600",
      style: "car"
    },
    {
      url: "https://picsum.photos/id/133/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/135/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/136/600/600",
      style: "train"
    },
    {
      url: "https://picsum.photos/id/141/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/145/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/15/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/155/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/16/600/600",
      style: "lake"
    },
    {
      url: "https://picsum.photos/id/169/600/600",
      style: "sunset"
    },
    {
      url: "https://picsum.photos/id/17/600/600",
      style: "road"
    },
    {
      url: "https://picsum.photos/id/175/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/18/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/182/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/19/600/600",
      style: "ocean"
    },
    {
      url: "https://picsum.photos/id/20/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/21/600/600",
      style: "waterfall"
    },
    {
      url: "https://picsum.photos/id/22/600/600",
      style: "bird"
    },
    {
      url: "https://picsum.photos/id/23/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/24/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/25/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/26/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/27/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/28/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/29/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/3/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/30/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/31/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/32/600/600",
      style: "mountain"
    },
    {
      url: "https://picsum.photos/id/33/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/34/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/35/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/36/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/37/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/38/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/39/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/4/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/40/600/600",
      style: "water"
    },
    {
      url: "https://picsum.photos/id/41/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/42/600/600",
      style: "piano"
    },
    {
      url: "https://picsum.photos/id/43/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/44/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/45/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/46/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/47/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/48/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/5/600/600",
      style: "lake"
    },
    {
      url: "https://picsum.photos/id/50/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/55/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/56/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/57/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/58/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/59/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/6/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/60/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/61/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/62/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/63/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/64/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/65/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/66/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/67/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/68/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/69/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/7/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/71/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/72/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/73/600/600",
      style: "city"
    },
    {
      url: "https://picsum.photos/id/74/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/75/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/76/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/77/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/78/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/79/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/8/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/80/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/81/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/82/600/600",
      style: "car"
    },
    {
      url: "https://picsum.photos/id/83/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/84/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/85/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/86/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/87/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/88/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/89/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/9/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/90/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/91/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/92/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/93/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/94/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/95/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/96/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/97/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/98/600/600",
      style: "nature"
    },
    {
      url: "https://picsum.photos/id/99/600/600",
      style: "nature"
    }
  ];

  const styles = ['dreamy', 'vibrant', 'cinematic', 'artistic', 'surreal', 'ethereal', 'mystical', 'fantasy'];
  
  for (let i = 0; i < count; i++) {
    const randomIndex = Math.floor(Math.random() * imageDatabase.length);
    const style = styles[Math.floor(Math.random() * styles.length)];
    const imageUrl = imageDatabase[randomIndex].url;
    
    images.push({
      id: `${Date.now()}-${i}-${Math.random().toString(36).substr(2, 9)}`,
      url: imageUrl,
      prompt: prompt,
      style: style,
      timestamp: new Date().toISOString()
    });
  }
  
  return images;
};

export const getWelcomeImages = () => {
  const welcomePrompts = [
    "a mystical forest with glowing mushrooms",
    "cyberpunk city at night with neon lights",
    "watercolor painting of a mountain lake",
    "surreal dreamscape with floating islands"
  ];
  
  const welcomeUrls = [
    "https://picsum.photos/id/104/600/600",
    "https://picsum.photos/id/106/600/600",
    "https://picsum.photos/id/116/600/600",
    "https://picsum.photos/id/119/600/600"
  ];
  
  const welcomeImages = [];
  
  for (let i = 0; i < welcomePrompts.length; i++) {
    welcomeImages.push({
      id: `welcome-${i}-${Date.now()}`,
      url: welcomeUrls[i],
      prompt: welcomePrompts[i],
      style: ['dreamy', 'vibrant', 'cinematic', 'surreal'][i],
      timestamp: new Date().toISOString()
    });
  }
  
  return welcomeImages;
};