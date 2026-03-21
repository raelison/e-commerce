import React, { useEffect, useState } from 'react';
import lightMode from '../../../assets/fondPublic/lightMode.png';
import darkMode from '../../../assets/fondPublic/darkMode.png';
import { useSelector } from 'react-redux';
import { Text } from '@mantine/core';
import BiryaniImg1 from "../../../assets/slide/biryani3.png";
import { Link } from 'react-router-dom';



const SectionHero = () => {
  const theme = useSelector(state => state.mode.mode || 'light')
  const imgSlide = useSelector(state => state.mode.img)
  const [imageId, setImageId] = React.useState(BiryaniImg1);
  const [img, setImg] = useState();

  useEffect(() => {

    if (theme === 'light') {
      setImg(lightMode)
    } else {
      setImg(darkMode)
    }

  }, [theme]);

  const bgImage = {
   // backgroundImage: `url(${img || lightMode})`,
    backgroundPosition: "center",
    // backgroundColor: "white",
    backgroundRepeat: "no-repeat",
    backgroundSize: "cover",
    height: "100%",
    width: "100%",
  };
  return (
    <>
      <div
        id="background"
        className="min-h-[550px] sm:min-h-[600px] dark:bg-gray-800 bg-white-100 flex justify-center dark:text-white items-center duration-200"
        style={bgImage}
      >
        <div className="container pb-8 sm:pb-0">
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {/****** */}
            <div
              data-aos="zoom-out"
              data-aos-duration="600"
              data-aos-once="true"
              className="flex flex-col justify-center gap-7 pt-12 sm:pt-0 text-center sm:text-left order-1 sm:order-1"
            >
              <h1 className="text-gray-800 text-5xl dark:text-white sm:text-6xl lg:text-7xl font-bold  ">
                Bienvenue sur{' '}

                <Text
                  component="span"
                  inherit
                  variant="gradient"
                  gradient={{ from: 'blue', to: 'blue' }}
                >
                  e-bay
                </Text>{' '}



              </h1>
              <p className="text-sm ">
                Lorem ipsum, dolor sit amet consectetur adipisicing elit. Eaque
                reiciendis inventore iste ratione ex alias quis magni at optio
              </p>
              <div>
                <Link to="/produit">
                  <button className=" bg-blue-600 hover:scale-105 duration-200 text-white py-2 px-4 rounded-full" >
                    Voir Menu
                  </button>
                </Link>
              </div>
            </div>
            {/* ***** Eto le affichige miodikodina
            <div className="order-2 sm:order-2 min-h-[450px] sm:min-h-[450px] flex justify-center items-center relative ">
              <div className="h-[300px] sm:h-[450px] overflow-hidden flex justify-center items-center">
                <img
                  data-aos="zoom-in"
                  data-aos-duration="400"
                  data-aos-once="true"
                  src={imageId}
                  alt="biryani img"
                  className="w-[300px] sm:w-[450px] sm:scale-125 pr-8 mx-auto spin"
                />
              </div>

              {/***** Eto ny listen'image reny  anatin'io imgSlide io n liste 
               *      imgSlide = [
                                { id: 1, img: BiryaniImg1},
                                {id: 2, img: BiryaniImg2},
                                {id: 3, img: BiryaniImg3},
                          ]
              
            <div className="flex lg:flex-col lg:top-1/2 lg:-translate-y-1/2 lg:py-2 justify-center gap-4 absolute bottom-[0px] lg:-right-10 bg-white/30 rounded-full">
                {imgSlide.map((item) => (

                  <img
                    data-aos="zoom-out"
                    data-aos-duration="500"
                    data-aos-once="true"
                    key={item.id}
                    src={item.img}
                    onClick={() =>
                      setImageId(item.img)
                    }
                    alt={item.id}
                    className="max-w-[80px] h-[80px] object-contain inline-block hover:scale-105 duration-200"
                  />
                ))}
              </div>
            </div> */}

          </div>
        </div>
      </div>
    </>
  );
};

export default SectionHero;