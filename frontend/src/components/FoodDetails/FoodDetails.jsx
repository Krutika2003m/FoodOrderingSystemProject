import React from 'react'
import { useParams } from 'react-router-dom'
import { food_list } from '../../assets/assets'
import "./Fooddetails.css";

const FoodDetails = () => {

  const { id } = useParams()

  const food = food_list.find((item) => item._id.toString() === id)

  if (!food) {
    return <h1>Food Not Found</h1>
  }

  return (
   <div className="food-details">

    <img src={food.image} alt="" />

    <div className="food-details-info">

        <h1>{food.name}</h1>

        <p>{food.description}</p>

        <h2>₹{food.price}</h2>

        <p><b>Ingredients:</b> {food.ingredients}</p>
        <p><b>Rating:</b> ⭐⭐⭐⭐☆</p>

  

    </div>

</div>
  )
}

export default FoodDetails