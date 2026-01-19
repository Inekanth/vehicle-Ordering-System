import React from 'react'
import Title from './Title'
import { assets } from '../assets/data'

const About = () => {
  return (
    <section className='max-padd-container py:16 xl:py-28 !pt-36'>
        {/**CONTAINER */}
        <div className='flex items-center flex-col lg:flex-row gap-14'>
            {/**INFO-LEFT SITE */}
            <div className='flex-[5]'>
                
                    <Title 
                    title1={"Your Trusted real Estate partner"}
                    title2={"Helping you every step of the way"}
                    paraStyle={"hidden"}
                    />

                    <p className='mb-10 mt-5 text-black'>
                        Find reliable car with transparent pricing, verified inspections, flaxible pickup and delevery options, and 24/7 customer support for a smooth rentel or buying experiance.
                    </p>

                    <div className='grid gap-6 md:grid-cols-2'>
                        <div className='p-4 rounded-xl bg-primary'>
                            <h5>Quick Services</h5>
                            <p className='text-sm mt-2'>book in second with instant confirmations and flexible pickup options, so you get on the road fast without waiting or hassles.</p>
                        </div>

                        <div className='p-4 rounded-xl bg-primaryOne'>
                            <h5>Wide vehicle Selections</h5>
                            <p className='text-sm mt-2'>book in second with instant confirmations and flexible pickup options, so you get on the road fast without waiting or hassles.</p>
                        </div>

                        <div className='p-4 rounded-xl bg-primaryTwo'>
                            <h5>Transparent Pricing</h5>
                            <p className='text-sm mt-2'>book in second with instant confirmations and flexible pickup options, so you get on the road fast without waiting or hassles.</p>
                        </div>

                        <div className='p-4 rounded-xl bg-primaryThree'>
                            <h5>24/7 services support</h5>
                            <p className='text-sm mt-2'>book in second with instant confirmations and flexible pickup options, so you get on the road fast without waiting or hassles.</p>
                        </div>
                    </div>
                
            </div>

            {/**IMAGE-RIGHT SITE */}
            <div className='flex-[4] flex gap-7'>
                <div className='relative flex justify-end mp-8 '>
                    <img src={assets.about1} alt="aboutIMG" className='rounded-xl' />
                </div>

                <div className='relative flex justify-end mt-8'>
                    <img src={assets.about2} alt="aboutIMG" className='rounded-xl' />
                </div>
            </div>
        </div>

    </section>
  )
}

export default About