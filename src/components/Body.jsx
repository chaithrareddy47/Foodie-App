import React, { useEffect, useState } from 'react'
import { SWIGGY_API } from '../utils/data'
import RestaurantCard from './RestaurantCard'

const Body = () => {
    const [allRestaurants,setAllRestaurants] = useState([])
    const [search,setSearch] = useState("")
    const [restroList,setRestroList] = useState([])

    useEffect(()=>{
        const fetchMenuData = async()=>{
           const data = await fetch(SWIGGY_API)
           const response = await data.json()

           const findCard = response.data.data.cards.find((data) => (data.card))
        //    console.log(findCard);
           
           const restaurantData = findCard?.card?.card?.gridElements?.infoWithStyle?.restaurants
           console.log(restaurantData);
           setAllRestaurants(restaurantData)
           setRestroList(restaurantData)
           
    }
        fetchMenuData()
    },[])

    const handleSearch = (e)=>{
setSearch(e.target.value)
    }

    const handleSearchBtn=()=>{
        console.log("button click");
        const searchBtn = allRestaurants.filter((items) => items.info.name.toLowerCase().includes(search.toLowerCase()))
        console.log(searchBtn);
        setRestroList(searchBtn)  
    }

    const handleTopRated = ()=>{
const topRated = allRestaurants.filter((data) => (data.info.avgRating > 4.5))
console.log(topRated);
setRestroList(topRated)

    }
    const handleClear= ()=>{
        setRestroList(allRestaurants)
    }
  return (
    <div className='res-body'>
      <div className='res-search'>
        <div>
            <input
       type='text'
       placeholder='Search for restaurant' 
       value={search}
       onChange={handleSearch}
        />
        <button onClick={handleSearchBtn}>search</button>
        </div>
        <button onClick={handleTopRated}>Top Rated</button>
        <button onClick={handleClear}>clear</button>
      </div>

      <div className='res-card'>
         {
            restroList.map((res)=>(
                <RestaurantCard key={res.info.id} resData={res}/>
            ))
         }
      </div>
    </div>
  )
}

export default Body
