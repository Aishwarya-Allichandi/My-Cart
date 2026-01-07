import React from 'react'

function Card(props) {
  return (
    <>
    <div style={{border:"solid 1px red", width:"250"}}>
    <img src={props.image} alt="" />
    <p>Movie name:{props.name}</p>
    <p>rating:{props.rating}</p>
    </div>
    </>
  )
}

export default Card