// UserCard.js
import React from 'react';

const cardStyle = {
  border: '1px solid #e0e0e0',
  borderRadius: '8px',
  boxShadow: '0 2px 8px #f0f0f0',
  padding: '20px',
  maxWidth: '280px',
  fontFamily: 'Arial, sans-serif',;
  background: '#fff',
  margin: '16px auto'
};

const nameStyle = {
  fontSize: '1.4rem',
  fontWeight: 'bold',
  marginBottom: '8px'
};

const ageStyle = {
  color: '#767676',
  marginBottom: '12px'
};

const bioStyle = {
  fontSize: '1rem',
  color: '#333'
};

function UserCard({ name, age, bio }) {
  return (
    <div style={cardStyle}>
      <div style={nameStyle}>{name}</div>
      <div style={ageStyle}>Age: {age}</div>
      <div style={bioStyle}>{bio}</div>
    </div>
  );
}

export default UserCard;
