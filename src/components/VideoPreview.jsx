import React, { useRef, useEffect } from 'react';

const VideoPreview = ({ src, isHovered, thumbnail }) => {
  const videoRef = useRef(null);

  useEffect(() => {
    if (videoRef.current) {
      if (isHovered) {
        videoRef.current.play().catch(e => console.log("Video play failed:", e));
      } else {
        videoRef.current.pause();
        videoRef.current.currentTime = 0;
      }
    }
  }, [isHovered]);

  return (
    <div className="relative w-full h-full overflow-hidden rounded-t-lg">
      {isHovered ? (
        <video
          ref={videoRef}
          src={src}
          loop
          muted
          playsInline
          className="w-full h-full object-cover transition-transform duration-700 scale-105"
          poster={thumbnail}
        />
      ) : (
        <img 
          src={thumbnail} 
          alt="Preview" 
          className="w-full h-full object-cover transition-transform duration-500"
        />
      )}
      {/* Gradient overlay for cinematic feel */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none" />
    </div>
  );
};

export default VideoPreview;