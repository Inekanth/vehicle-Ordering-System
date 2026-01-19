import React from 'react'

const Title = ({
    title1,
    title2,
    titleStyle,
    title2Style,
    paraStyle,
    para,
    }) => {

  return (
    <div className={titleStyle}>
        <h4 className='text-blue-300'>{title1}</h4>
        <div className='flex flex-col xl:flex-row xl:justify-between'>
            <h1 className={`${title2Style} capitalize`}>{title2}</h1>
            <p className={`${paraStyle} max-w-lg xl:place-self-end xl:relative xl:bottom-3 text-black`}>
                {para ? para : "Find reliable car with transparent pricing, verified inspections, flaxible pickup and delevery options, and 24/7 customer support for a smooth rentel or buying experiance."}
            </p>
        </div>
    </div>
  )
}

export default Title