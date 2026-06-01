// src/components/images/ImageGrid.jsx
import React from 'react';
import ImageCard from './ImageCard';

const ImageGrid = ({ images, setImages }) => {
  if (!images || images.length === 0) {
    return (
      <div className="text-center py-20">
        <div className="text-gray-400">No images yet. Start by generating some!</div>
      </div>
    );
  }

  const handleDelete = (id) => {
    setImages(prev => prev.filter(img => img && img.id !== id));
  };

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5 md:gap-6 pb-10">
      {images.map((image, index) => {
        // Skip if image is undefined or missing url
        if (!image || !image.url) {
          console.warn('Invalid image data:', image);
          return null;
        }
        return (
          <ImageCard 
            key={image.id || index} 
            image={image} 
            index={index}
            onDelete={handleDelete}
          />
        );
      })}
    </div>
  );
};

export default ImageGrid;