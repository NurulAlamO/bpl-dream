import React from 'react';
import navImg from '../../assets/logo.png'
import dolar from '../../assets/dollar 1.png'
const Navbar = ({avilabaleBalance}) => {
    return (
         <div className="navbar max-w-[1200px] mx-auto">
            <div className="flex-1">
              <a className="btn btn-ghost text-xl">
                <img className='w-[60px] h-[60px]' src={navImg} alt="" />
              </a>
            </div>
            <div className="flex items-center">
              <span className='mr-2'>{avilabaleBalance}</span>
              <span className='mr-2'>coin</span>
              <img src={dolar} alt="" />
            </div>
        </div>
    );
};

export default Navbar;