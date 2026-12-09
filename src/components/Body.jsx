
import RestaurantCard from "./RestaurantCard"
import useRestroMenu from "../utils/useRestroMenu"
 
import { useEffect, useState } from "react";

const Body = () => {
    const restaurants = useRestroMenu()
    console.log(restaurants);

    const [listOfRestaurant,setListOfRestaurant] = useState(restaurants)

    useEffect(()=>{
        setListOfRestaurant(restaurants)
    },[listOfRestaurant])

  return (
    <div className='body'>
        <div className='search-bar'>
            <div className='search'>
            <input type='text'
            placeholder='Search for resaturant'
            className='input'
            />
                <button>search</button>
            </div>
            <button>⭐Top Rated </button>
            <button>Clear </button> 
        </div>
      <div className="res-card-compo">
       {
        listOfRestaurant.map((items) =>(
            <RestaurantCard key={items?.info?.id} resObj={items}/>
        ))
       }
      </div>
    </div>
  )
}

export default Body
