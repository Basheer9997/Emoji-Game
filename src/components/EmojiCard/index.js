import {Component} from 'react'
import './index.css'

class EmojiCard extends Component {
  render() {
    const {emoji, onClickEmoji} = this.props
    const {id, emojiName, emojiUrl} = emoji
    const onClickEmojiItem = () => {
      onClickEmoji(id)
    }
    return (
      <li className="emoji-item">
        <button
          type="button"
          className="emoji-button"
          onClick={onClickEmojiItem}
        >
          <img src={emojiUrl} alt={emojiName} className="emoji-img" />
        </button>
      </li>
    )
  }
}

export default EmojiCard
