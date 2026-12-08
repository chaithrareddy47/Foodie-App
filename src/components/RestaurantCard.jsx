import { CDN_URL } from "../utils/data";

const RestaurantCard = ({resObj}) => {

    const {name,cloudinaryImageId,locality} = resObj.info;
    console.log(name)
    
  return (
    <div className="res-card">
        {/* <img src={`${CDN_URL}${cloudinaryImageId}`}/> */}
      <p>{name}</p>
      <p>{locality}</p>
    </div>
  )
}

export default RestaurantCard
