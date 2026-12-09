import React from 'react'
import { CDN_URL } from '../utils/data';

const RestaurantCard = ({resData}) => {
  const {name,cloudinaryImageId,cuisines,avgRating} = resData.info;
  const {slaString} = resData.info.sla;
  return (
    <div className='res-container'>
      <div>
        <img src={`${CDN_URL}${cloudinaryImageId}`}
      className='res-img'/>
      </div>
      <div>
        <p>{name}</p>
        <p>{avgRating}  - <span>{slaString}</span></p>
        <p>{cuisines.join(", ")}</p>
      </div>
      
    </div>
  )
}

export default RestaurantCard
