import { useState } from "react";
import "./LikeCard.css";

export default function PostCard({ username, profileImage, postImage, caption }) {
  let [like, setlike] = useState('🤍')
  let [count, setcount] = useState(0)

  let handlelike = () => {
    if (like == '🤍') {
      setlike('❤️')
      setcount(count + 1)
    } else {
      setlike('🤍')
      setcount(count - 1)
    }
  }

  return (
    <div className="post-card">
      <div className="post-header">
        <img className="avatar" src={profileImage} alt={username} />
        <span className="username">{username}</span>
      </div>

      <div className="image-wrap">
        <img className="post-image" src={postImage} alt="post" />
      </div>

      <div className="like-row">
        <button className="heart" onClick={handlelike}>
          {like}
        </button>
        <span className="like-count">
          {count} {count === 1 ? "Likes" : "Like"}
        </span>
      </div>

      <p className="caption">
        <b>Caption:</b> <i>{caption}</i>
      </p>
    </div>
  )
}