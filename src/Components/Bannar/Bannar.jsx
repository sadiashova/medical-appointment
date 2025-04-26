import React from 'react';
import doctorsImage from '../../../C001-assets/banner-img-1.png'

const Bannar = () => {
    return (
        <div className='bg-[#ffff] border-2 border-[#FFFFFF] rounded-2xl my-6 py-8 mx-20'> 
            <h1 className='text-[48px] font-bold plust-font text-center'>Dependable Care, Backed by Trusted <br /> Professionals.</h1>
            <p className='plus-font font-[500] text-center'>Our platform connects you with verified, experienced doctors across various specialties — all at your convenience. Whether it's a <br /> routine checkup or urgent consultation, book appointments in minutes and receive quality care you can trust.</p>
            <div className='flex justify-center gap-3 m-4'>
            <label className="input">
  <svg className="h-[1em] opacity-50" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24">
    <g
      strokeLinejoin="round"
      strokeLinecap="round"
      strokeWidth="2.5"
      fill="none"
      stroke="currentColor"
    >
      <circle cx="11" cy="11" r="8"></circle>
      <path d="m21 21-4.3-4.3"></path>
       </g>
     </svg>
         <input type="search" required placeholder="Search" />
       </label>
       <button className='bg-blue-500 text-white p-2 rounded-3xl px-2'>Search Now</button>
            </div>
            <div className='flex justify-center gap-5 p-6'>
                <img src={doctorsImage} alt="" />
                <img src={doctorsImage} alt="" />
            </div>
        </div>
        
    );
};

export default Bannar;