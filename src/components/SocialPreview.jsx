// src/components/SocialPreview.jsx
import React from 'react';

const SocialPreview = ({ platform, username, followers, icon, color }) => {
  const [isLiked, setIsLiked] = React.useState(false);

  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl p-4 shadow-md hover:shadow-xl transition-all duration-300 group">
      <div className="flex items-center justify-between mb-3">
        <div className="flex items-center gap-3">
          <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${color} flex items-center justify-center`}>
            <i className={`fab fa-${icon} text-white text-xl`}></i>
          </div>
          <div>
            <div className="font-semibold text-gray-800 dark:text-white">{platform}</div>
            <div className="text-sm text-gray-500 dark:text-gray-400">@{username}</div>
          </div>
        </div>
        <button
          onClick={() => setIsLiked(!isLiked)}
          className="text-gray-400 hover:text-red-500 transition-colors"
        >
          <i className={`${isLiked ? 'fas fa-heart text-red-500' : 'far fa-heart'} text-xl`}></i>
        </button>
      </div>
      
      <div className="mb-3">
        <div className="text-2xl font-bold text-gray-800 dark:text-white">{followers.toLocaleString()}</div>
        <div className="text-xs text-gray-500 dark:text-gray-400">followers</div>
      </div>
      
      <div className="flex gap-3 text-sm text-gray-600 dark:text-gray-300">
        <div className="flex items-center gap-1">
          <i className="fas fa-chart-line"></i>
          <span>+12% this month</span>
        </div>
      </div>
      
      <div className="mt-3 pt-3 border-t border-gray-200 dark:border-gray-700">
        <div className="flex gap-2">
          <button className="flex-1 py-1 px-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            <i className="fab fa-twitter mr-1"></i> Share
          </button>
          <button className="flex-1 py-1 px-2 bg-gray-100 dark:bg-gray-700 rounded-lg text-sm hover:bg-gray-200 dark:hover:bg-gray-600 transition-colors">
            <i className="fas fa-bookmark mr-1"></i> Save
          </button>
        </div>
      </div>
    </div>
  );
};

export default SocialPreview;