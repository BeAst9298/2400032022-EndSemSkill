import React from 'react'

const Header = () => {
  return (
    <div className='headerSection'>
    <div className='left'>

    <div className='title'><h6>KLU SHOPPING MALL</h6>
    </div>
    </div>
    <div className='centre'>
    <ul>
        <li>Womens Fashion</li>
        <li>Mens Fashion</li>
        <li>Childrens Fashion</li>
        <li>Beauty</li>
    </ul>
    </div>
    <div className='search'>
    <input type="text" placeholder='search'/>
    </div>
    <div className='right'>
    <div className='signin'>SignIn/SignUp</div>
    <div className='cart'>Cart</div>
    </div>
    </div>
  )
}

export default Header