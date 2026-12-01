import React, { useEffect } from 'react'
import { useState } from 'react'
import Search from '../components/Search'
import RecipeList from '../components/RecipeList'
import { getRecipes } from '../Services/api'

const Recipes = () => {

  const [searchedQuery, setSearchedQuery] = useState("");
  const [recipes,setRecipes] = useState([]);

  useEffect(()=>{
    getSearchedResults();
  },[searchedQuery])
  
  
  const getSearchedResults = async() => {
  let result = await getRecipes(searchedQuery);
      if(result && result.recipes) {
        setRecipes(result.recipes);
      }
  }



  return (
    <>
      <Search setSearchedQuery={setSearchedQuery}/>
      <RecipeList recipes={recipes} searchedQuery={searchedQuery}/>

    </>
  )
}

export default Recipes
