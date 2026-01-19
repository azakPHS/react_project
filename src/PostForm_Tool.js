import React, { use, useState } from 'react'

export default function PostForm_Tool() {
    const [text, setText] = useState("");
    const [img, setImg] = useState(null);
    const [video, setVideo] = useState(null);
    const [like, setLike] = useState(false);
    const [likeCount, setLikeCount] = useState(0);

    let heart = () => {
        setLike(!like);
    }

  return (
    <div>
        <button onClick={toggleLike} style={styles.likeButton}>
        {liked ? "❤️ 좋아요 취소" : "🤍 좋아요"}
      </button>
    </div>
  )
}
