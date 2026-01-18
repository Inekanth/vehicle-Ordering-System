import React from 'react'
import { assets, cities } from '../assets/data'

const Hero = () => {
  return (
    <section className='bg-primary'> 
        {/*CONTAINER*/}
        <div className='max-padd-container relative flex flex-col items-center text-center gap-9 py-5 pt-32 z-10'>
            {/** Content */}
            <div className='flexCenter flex-col gap-y-9'>
                <div className='text-center max-w-5xl'>
                    <h1 className='capitalize leading-tight'>
                        Explore {" "} <span className='bg-gradient-to-r from-blue-300 to to-white'>Premium Vehicles </span> available in exciting destinations.</h1>
                </div>
                
                {/* Search/booking form */}
                <form className=' bg-white text-gray-500
                                    rounded-md md:rounded-full
                                    px-6 md:pl-12 py-4
                                    flex flex-col md:flex-row
                                    gap-6 lg:gap-x-8
                                    max-w-md md:max-w-4xl
                                    ring-1 ring-slate-900/5
                                    mx-auto'>

                     <div className='flex flex-col w-full'>
                         <div className='flex items-center gap-2'>
                            <img src={assets.pin} alt="pinICON" width={20} />
                            <label htmlFor="destinationInput">Destination</label>
                         </div>
                            <input list='destinations' id="destinationInput" type="text" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none capitalize" placeholder="Type here" required />
                            <datalist id = "destinations">
                                {cities.map((city, index)=>(
                                    <option value={city} key={index} />
                                ))}
                            </datalist>
                     </div>

                    <div className='flex flex-col w-full'>
                      <div className='flex items-center gap-2'>
                        <img src={assets.calendar} alt="calenderIcon" width={20} />
                             <label htmlFor="pickUp">Pick Up</label>
                     </div>
                        <input id="pickUp" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
                    </div>

                     <div className='flex flex-col w-full'>
                        <div className='flex items-center gap-2'>
                            <img src={assets.calendar} alt="calenderIcon" width={20} />
                                <label htmlFor="dropOff">Drop Off</label>
                        </div>
                            <input id="dropOff" type="date" className=" rounded border border-gray-200 px-3 py-1.5 mt-1.5 text-sm outline-none" />
                    </div>

                    
                    <button type='submit' className='flexCenter gap-1 rounded-md md:rounded-full bg-blue-300 text-white py-2 md:py-5 px-8 my-auto max-md:w-full max-md:py-1 cursor-pointer' >
                        <img src={assets.search} alt="searchIcon" className='invert'/>
                            <span>Search</span>
                    </button>
                </form> 

                {/*End form*/}
            </div>
            <div className="flex justify-center">
                <img src={assets.bg} alt="bgIMG" className='w-full md:w-[77%]' />
            </div>
        </div>
    </section>
  )
}

export default Hero