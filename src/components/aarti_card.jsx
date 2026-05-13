import React from 'react'

const Aarti_card = ({ godName, godImage, onViewClick }) => {
  return (
    <div>
      <div className="card">
        <div className="container">
          <div className="top">
              <img src={godImage} alt={godName} />
          </div>
          <div className="middle">
           <h1 className='heading'>{godName}</h1>
          </div>
          <div className="bottom">
           <button onClick={onViewClick}>View</button>
          </div>
          
          </div>
        </div>
    </div>
  )
}

export default Aarti_card
