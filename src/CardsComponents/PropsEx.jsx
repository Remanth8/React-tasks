import React from 'react'
import './PropsEx.css'

export default function PropsEx(Movie) {
  return (
    <div className="mv-item" style={{ "--i": Movie.rank }}>
      <span className="mv-num">{Movie.rank}</span>

      <div className="mv-card">
        <img src={Movie.url} alt={Movie.name} />
        <div className="mv-info">
          <h3>{Movie.name}</h3>
          <p>{Movie.rating}/5⭐</p>
        </div>
      </div>
    </div>
  )
}