
import RestaurantCard from "./RestaurantCard"
import useRestroMenu from "../utils/useRestroMenu"
import { useEffect, useState } from "react";

const Body = () => {
    const menu = useRestroMenu()
    console.log(menu);

    const [listOfRestaurant,setListOfRestaurant] = useState(menu)

    useEffect(()=>{
        setListOfRestaurant(menu)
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
