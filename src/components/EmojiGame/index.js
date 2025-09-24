/* 
Quick Tip 

- Use the below function in the EmojiGame Component to shuffle the emojisList every time when an emoji is clicked.

const shuffledEmojisList = () => {
  const {emojisList} = this.props
  return emojisList.sort(() => Math.random() - 0.5)
}

*/

// Write your code here.

import {Component} from 'react'
import NavBar from '../NavBar'
import EmojiCard from '../EmojiCard'
import WinOrLoseCard from '../WinOrLoseCard'

import './index.css'

class EmojiGame extends Component {
  state = {clickedEmojis: [], topScore: 0, isGameEnd: false}

  getShuffledEmojisList = () => {
    const {emojisList} = this.props
    return emojisList.sort(() => Math.random() - 0.5)
  }

  onClickEmoji = id => {
    const {emojisList} = this.props
    const {clickedEmojis} = this.state
    console.log(clickedEmojis.length)
    console.log(id)

    const isPresent = clickedEmojis.includes(id)
    console.log(isPresent)
    if (isPresent) {
      this.finishGameAndSetTopScore(clickedEmojis.length)
    } else {
      if (emojisList.length - 1 === clickedEmojis.length) {
        this.finishGameAndSetTopScore(emojisList.length)
      }
      this.setState(prevState => ({
        clickedEmojis: [...prevState.clickedEmojis, id],
      }))
    }
  }

  finishGameAndSetTopScore = newScore => {
    const {topScore, isGameEnd} = this.state
    if (newScore > topScore) {
      this.setState({topScore: newScore, isGameEnd: true})
    } else {
      this.setState({isGameEnd: true})
    }
  }

  renderEmojiList = () => {
    const shuffledEmojisList = this.getShuffledEmojisList()
    return (
      <ul className="emojis-list-container">
        {shuffledEmojisList.map(eachEmoji => (
          <EmojiCard
            key={eachEmoji.id}
            emoji={eachEmoji}
            onClickEmoji={this.onClickEmoji}
          />
        ))}
      </ul>
    )
  }

  renderWinOrLossCard = () => {
    const {clickedEmojis} = this.state
    const {emojisList} = this.props
    const isWon = clickedEmojis.length === emojisList.length
    return (
      <WinOrLoseCard
        isWon={isWon}
        clickedEmojis={clickedEmojis}
        restartGame={this.restartGame}
      />
    )
  }

  restartGame = () => {
    this.setState({clickedEmojis: [], isGameEnd: false})
  }

  render() {
    const {clickedEmojis, topScore, isGameEnd} = this.state
    return (
      <div className="app-container">
        <NavBar
          clickedEmojis={clickedEmojis}
          topScore={topScore}
          isGameEnd={isGameEnd}
        />
        <div className="emojis-body-container">
          {isGameEnd ? this.renderWinOrLossCard() : this.renderEmojiList()}
        </div>
      </div>
    )
  }
}

export default EmojiGame
