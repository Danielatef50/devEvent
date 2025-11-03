'use client'
import Image from 'next/image'
import React from 'react'

const ExploreBtn = () => {
  return (
    <section>
      <button type='button' id='explore-btn' className='mt-7 mx-auto' onClick={()=>{console.log('clicked!')}}>
        <a href='#events'> Explore Events <Image src='/icons/arrow-down.svg' alt='arrow-down' width={24} height={24}/></a>
      </button>
      <div className='mt-20 space-y-7'>
          <h1>Featured events</h1>
          <ul className='events'>
            {[1,2,3,4,5].map(item=>(<li key={item}>event {item}</li>))}
          </ul>
      </div>
    </section>
    
  )
}

export default ExploreBtn