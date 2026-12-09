import { CDN_URL } from "../utils/data";
import { Star } from "lucide-react";

const RestaurantCard = ({resObj}) => {

    const {name,cloudinaryImageId,locality,avgRating} = resObj.info;
   
    
  return (
    <div className="res-card">
        <div>
          <img src={`${CDN_URL}${cloudinaryImageId}`}
        alt={name}
        className="res-image"
        />
        <p>
          <Star />
          {avgRating}</p>
        </div>
        <div className="res-desc">
          <h1 className="res-name">{name}</h1>
      <p>{locality}</p>
        </div>
      
    </div>
  )
}

export default RestaurantCard
