import React, { useState } from 'react';
import './SocialPost.css';

const PostCard = () => {
  const [likes, setLikes] = useState(124);
  const [isLiked, setIsLiked] = useState(false);
  const [comments, setComments] = useState(18);
  const [shares, setShares] = useState(7);

  const handleLike = () => {
    if (isLiked) {
      setLikes(prev => prev - 1);
    } else {
      setLikes(prev => prev + 1);
    }
    setIsLiked(!isLiked);
  };

  const handleComment = () => {
    setComments(prev => prev + 1);
    alert("💬 Comment box would open here in a real app!");
  };

  const handleShare = () => {
    setShares(prev => prev + 1);
    alert("🔗 Post shared successfully!");
  };

  return (
    <div className="postCard">
      {/* Header */}
      <div className="postHeader">
        <img
          src="https://avatars.githubusercontent.com/u/239330382?v=4"
          alt="profile"
          className="profilePic"
        />
        <div className="userInfo">
          <h3>Ismail Marwat Developer</h3>
          <p>1 min ago • 🌍</p>
        </div>
      </div>

      {/* Post Text */}
      <div className="postContent">
        <p>
          Learning React is absolutely amazing! I also have solid experience in JavaScript.
          React makes building dynamic UIs so much fun 🚀
        </p>
      </div>

      {/* Image */}
      <div className="postImage">
        <img
          src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRkCrVGsWGPEkgDOqTplqKutzAgbZo9gUxseg&s"
          alt="Post"
        />
      </div>

      {/* Stats */}
      <div className="postStats">
        <span>👍 {likes} Likes</span>
        <span>💬 {comments} Comments</span>
        <span>🔗 {shares} Shares</span>
      </div>

      {/* Actions */}
      <div className="postActions">
        <button
          onClick={handleLike}
          className={`actionBtn ${isLiked ? 'liked' : ''}`}
        >
          👍 {isLiked ? 'Liked' : 'Like'}
        </button>

        <button onClick={handleComment} className="actionBtn">
          💬 Comment
        </button>

        <button onClick={handleShare} className="actionBtn">
          🔗 Share
        </button>
      </div>
    </div>
  );
};

export default PostCard;