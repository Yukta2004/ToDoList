import React from 'react'

const Navbar = () => {
  return (
      <div>
          <nav className='flex justify-evenly bg-orange-300 text-yellow-900 py-4'>
              <div className="logo cursor-pointer"><span className='font-bold text-xl mx-9'>iTask</span> </div>
              <ul className="flex gap-10 mx-20">
                  <li className='cursor-pointer font-medium hover:font-bold transition-all duration-100'>Home</li>
                  <li className='cursor-pointer font-medium hover:font-bold transition-all duration-100'>Your Tasks</li>
              </ul>
          </nav>
    </div>
  )
}

export default Navbar
