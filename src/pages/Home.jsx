import React from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

const Home = () => {
  return (
    <div className="home">
      <div className="home-overlay">
        <div className="home-content">
          <h1 className="home-title">Paradise Nursery</h1>
          <p className="home-description">
            Welcome to Paradise Nursery, where nature meets your home. We specialize in 
            bringing the beauty of indoor plants into your living space. From air-purifying 
            plants that enhance your well-being to stunning foliage that transforms any room, 
            we offer a curated selection of healthy, vibrant houseplants. Each plant is 
            carefully selected and nurtured to ensure it thrives in your home. Start your 
            journey to a greener, more beautiful living space today.
          </p>
          <Link to="/shop" className="get-started-btn">
            Get Started
          </Link>
        </div>
      </div>
    </div>
  )
}

export default Home

