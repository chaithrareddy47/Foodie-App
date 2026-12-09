import { useEffect, useState } from "react"


const useRestroMenu = () => {
    const [allRestaurants,setAllRestaurants] = useState([])

  useEffect(()=>{
    const fetchRestroData = async()=>{
        const data = await fetch('https://namastedev.com/api/v1/listRestaurants')

        const response =  await data.json()
        // console.log(response);

        const resData = response.data.data.cards

        const findData = resData.find((data) =>(data?.card?.card?.gridElements))
        
        // console.log(findData)

        
        const restaurant = findData.card.card.gridElements.infoWithStyle.restaurants
        // console.log(restaurant);
        setAllRestaurants(restaurant)
        
    }
    fetchRestroData()
  },[])

  return allRestaurants;
}

export default useRestroMenu
