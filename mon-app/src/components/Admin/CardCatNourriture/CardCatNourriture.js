import React from 'react';
import Card from './Card';
import { ImageCard } from './ImageCard';

const CardCatNourriture = () => {
    const burgers = [
        { name: 'Cheese Burger' },
        { name: "Double Cheese" },
      ];
    
      return (
        <div className="flex justify-center items-center h-screen bg-gray-100">
          <Card title="Burgers" items={burgers} />
          <ImageCard/>
        </div>
      );
};

export default CardCatNourriture;