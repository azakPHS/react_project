import React, { useState } from "react";

function PostForm_Tool({ userName, text, image, video }) {
  const [liked, setLiked] = useState(false);

  const toggleLike = () => {
    setLiked(!liked);
  };

  return (
    <div style={styles.container}>
      <div style={styles.post}>
        {/* 사용자 이름 */}
        <div style={styles.header}>
          <span style={styles.username}>{userName}</span>
        </div>

        {/* 텍스트 */}
        {text && <p style={styles.text}>{text}</p>}

        {/* 사진 */}
        {image && <img src={image} alt="post" style={styles.image} />}

        {/* 동영상 */}
        {video && <video src={video} controls style={styles.video} />}

        {/* 좋아요 버튼 */}
        <button onClick={toggleLike} style={styles.likeButton}>
          {liked ? "❤️ 좋아요" : "🤍 좋아요"}
        </button>
      </div>
    </div>
  );
}

export default PostForm_Tool;

/* ================= 스타일 ================= */

const styles = {
  container: {
    display: "flex",
    justifyContent: "center",
  },
  post: {
    width: "400px",
    border: "1px solid #ddd",
    borderRadius: "10px",
    padding: "15px",
    marginBottom: "20px",
    backgroundColor: "#fff",
  },
  header: {
    marginBottom: "10px",
  },
  username: {
    fontWeight: "bold",
    fontSize: "16px",
  },
  text: {
    marginBottom: "10px",
  },
  image: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  video: {
    width: "100%",
    borderRadius: "8px",
    marginBottom: "10px",
  },
  likeButton: {
    border: "none",
    background: "none",
    fontSize: "16px",
    cursor: "pointer",
  },
};
