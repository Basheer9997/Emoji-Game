import {Component} from 'react'
import './index.css'

class NavBar extends Component {
  getScoreContainer = () => {
    const {clickedEmojis, topScore, isGameEnd} = this.props
    const currentScore = clickedEmojis.length
    if (isGameEnd) {
      return null
    }
    return (
      <div className="score-container">
        <p className="score-text">Score: {currentScore}</p>
        <p className="score-text">Top Score: {topScore}</p>
      </div>
    )
  }

  render() {
    return (
      <div className="nav-container">
        <div className="logo-title-container">
          <img
            src="https://assets.ccbp.in/frontend/react-js/game-logo-img.png"
            alt="emoji logo"
            className="emoji-logo"
          />
          <h1 className="emoji-game-text">Emoji Game</h1>
        </div>
        {this.getScoreContainer()}
      </div>
    )
  }
}

export default NavBar
