import {Component} from 'react'
import './index.css'

class WinOrLoseCard extends Component {
  render() {
    const {isWon, clickedEmojis, restartGame} = this.props
    const winImg = 'https://assets.ccbp.in/frontend/react-js/won-game-img.png'
    const loseImg = 'https://assets.ccbp.in/frontend/react-js/lose-game-img.png'

    const imageUrl = isWon ? winImg : loseImg
    const gameStatus = isWon ? 'You Won' : 'You Lose'
    const textLabel = isWon ? 'Best Score' : 'Score'
    const score = clickedEmojis.length

    const onClickPlayAgain = () => {
      restartGame()
    }

    return (
      <div className="win-lose-container">
        <img src={imageUrl} className="win-lose-img" alt="win or lose" />
        <div className="game-status-container">
          <h1 className="game-status-text">{gameStatus}</h1>
          <p className="text-label">{textLabel}</p>
          <p className="score">{score}/12</p>
          <button
            type="button"
            onClick={onClickPlayAgain}
            className="Play-again-button"
          >
            Play Again
          </button>
        </div>
      </div>
    )
  }
}

export default WinOrLoseCard
