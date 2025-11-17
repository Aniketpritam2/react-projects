/*index.jsx*/
import React,{useState} from 'react';
import {Hero} from '/src/pages/landing/components/Hero.jsx'
import FeatureRecipes from '/src/pages/landing/components/FeatureRecipe.jsx'
import {RecipeGallery} from '/src/pages/landing/components/RecipeGallery'
import Blogs from './components/Blogs';

import useTheme from '../../components/useTheme';


export default function Landing() {
  const { theme,setTheme } = useTheme();
  return (
    <div className={`bg-white text-black${theme === "dark" ? "dark" : "light"}`}>
      <main className="bg-white  text-black  dark:bg-gray-900 dark:text-white">
        <Hero/>
        <FeatureRecipes/>
        <RecipeGallery/>
        <Blogs/>
      </main>
    </div>
  )
}

