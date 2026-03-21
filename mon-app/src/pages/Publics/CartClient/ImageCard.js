import React from 'react';

import BiryaniImg1 from "../../../assets/slide/biryani3.png";

const ImageCard = () => {
  return (
    <div className="container mx-auto p-4">
    <div className="border rounded-lg p-1 shadow-lg m-4">
    <div 
      className="relative h-90 block bg-gray-50 dark:bg-dark-700 shadow-lg rounded-md overflow-hidden group"
    >
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-500 ease-in-out group-hover:scale-105" 
        style={{ backgroundImage: `url(${BiryaniImg1})`,
        backgroundPosition: "center",
        backgroundRepeat: "no-repeat",
        backgroundSize: "cover",
        height: "100%", 
        width: "100%", }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-transparent to-black opacity-90"></div>
      <div className="relative flex flex-col justify-end h-full p-4 z-10">
        <div>
          <p className="text-lg font-semibold text-white mb-1">Journey to Swiss Alps</p>
          <div className="flex justify-between items-center gap-x-2">
            <p className="text-sm text-dark-200">Robert Gluesticker</p>
            <div className="flex items-center gap-x-4">
              <div className="flex items-center gap-x-2">
                <svg 
                  className="w-4 h-4 stroke-current text-dark-200" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M15 19l-7-7 7-7"
                  />
                </svg>
                <p className="text-sm text-dark-200">7847</p>
              </div>
              <div className="flex items-center gap-x-2">
                <svg 
                  className="w-4 h-4 stroke-current text-dark-200" 
                  fill="none" 
                  viewBox="0 0 24 24" 
                  stroke="currentColor"
                >
                  <path 
                    strokeLinecap="round" 
                    strokeLinejoin="round" 
                    strokeWidth="2" 
                    d="M7 7h10M7 12h4m1 9a9 9 0 100-18 9 9 0 000 18z"
                  />
                </svg>
                <p className="text-sm text-dark-200">5</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
    </div>
    </div>
  );
};

export default ImageCard;

