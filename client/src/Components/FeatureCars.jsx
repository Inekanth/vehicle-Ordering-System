import React from 'react'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { assets, cities, dummyCars } from '../assets/data'
import Title from './Title'
import Item from './Item'



const FeatureCars = () => {
  const [featured, setFeatured] = useState ([])

  useEffect (() => {
    const data = dummyCars.filter((car)=> cities.includes (car.city))
    setFeatured (data)

  }, [dummyCars])

  return (
    <section>
      <Title 
        title1={"Your Next car Awaits"}
        title2={"Start Driving With Ease"}
        titleStyle={"mb-10"}
      />

      <div className="flexBetween ml-3 mt-8 mb-6">
        <h5>
          <span className="font-bold">
            Displying 1-6
          </span> from 3k listings
        </h5>
      </div>
      
    </section>
  )
}

export default FeatureCars