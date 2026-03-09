import React from 'react';

export const MyComposition = ({ imageUrl }: { imageUrl?: string }) => {
  return (
    <div style={{ flex: 1, backgroundColor: 'black', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
      {imageUrl ? (
        <img 
          src={imageUrl} 
          style={{ 
            width: '100%', 
            height: '100%', 
            objectFit: 'cover' 
          }} 
          alt="Generated"
        />
      ) : (
        <div style={{ color: 'white', fontSize: 40 }}>No Image</div>
      )}
    </div>
  );
};
