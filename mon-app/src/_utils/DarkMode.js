import React, { useEffect, useState } from 'react';
import lightBtn from '../assets/themes/light-mode-button.png'
import darkBtn from '../assets/themes/dark-mode-button.png'
import { themeService } from '../_services/theme.service';
import { Tooltip, useComputedColorScheme, useMantineColorScheme } from '@mantine/core';
import { useDispatch } from 'react-redux';

import { Mode } from '../redux/ThemeRedux/ThemeAction/ThemeAcion';



const DarkMode = () => {
    const dispatch = useDispatch()

    const [theme, setTheme] = useState(
        themeService.getTheme() ? themeService.getTheme() : themeService.getTheme()
    );

    const {setColorScheme } = useMantineColorScheme();
    const computedColorScheme = useComputedColorScheme('light');
    const toggleColorScheme = () => {
        setColorScheme(computedColorScheme === "dark"?'light':'dark');
    }

    const themeImg = () => {
        if(theme !== "dark"){
            Mode(theme)(dispatch)
        }else {
            Mode(theme)(dispatch)
        }
    }

    const element = document.documentElement;

    useEffect(() => {

        if(theme === "dark"){
            Mode(theme)(dispatch)
            element.classList.add("dark");
            setColorScheme("dark")
            themeService.setTheme("dark")

        }else {
            Mode(theme)(dispatch)
            element.classList.remove("dark");
            themeService.setTheme("light")
        }
    }, [theme]);
    return (
        <>
            <div className="relative ">
                <Tooltip label={theme !== "dark" ? "Mode Sombre" : "Mode Clair"}> 
                    <img
                    src={theme === "dark" ? darkBtn : lightBtn}
                    alt="light"
                    onClick={() =>{
                        themeImg();
                        toggleColorScheme();
                        setTheme((data) => (data === "dark" ? "light" : "dark"));
                    }
                        
                    }
                    className={`w-12 cursor-pointer drop-shadow-[0px_0px_0px_rgba(0,0,0,0.5)] transition-all duration-300 absolute right-0 z-10  ${
                        theme === "dark" ? "opacity-0" : "opacity-100"
                    } `}
                    />
                </Tooltip>
                <Tooltip label={theme !== "dark" ? "Mode Sombre" : "Mode Clair"}> 
                    <img
                    src={theme === "dark" ? darkBtn : lightBtn}
                    alt="dark"
                    onClick={() =>{
                        themeImg();
                        toggleColorScheme();
                        setTheme((data) => (data === "dark" ? "light" : "dark"));
                    }
                    }
                    className="w-12 cursor-pointer drop-shadow-[1px_1px_2px_rgba(0,0,0,0.5)] duration-300 "
                    />
                </Tooltip>
            </div>
        </>
    );
};

export default DarkMode;