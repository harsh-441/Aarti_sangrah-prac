import React from 'react';

const Aarti_view = ({ god, onBackClick }) => {
  if (!god) return null;

  return (
    <div className="aarti-view-container">
      <button className="back-button" onClick={onBackClick}>
        &larr; Back to Aarti Collection
      </button>
      
      <div className="aarti-view-header">
        <img className="aarti-view-image" src={god.godImage} alt={god.godName} />
        <h1 className="aarti-view-title">{god.godName} Aarti</h1>
      </div>
      
      <div className="aarti-text-container">
        <div className="aarti-text">
          {god.aartiText || "Aarti text will be added soon..."}
        </div>
      </div>
    </div>
  );
};

export default Aarti_view;
