import React from "react";
import "./LoadingSkeleton.css";

interface LoadingSkeletonProps {
  progress: number;
}

const LoadingSkeleton: React.FC<LoadingSkeletonProps> = ({ progress }) => {
  return (
    <div className="v360-loading-skeleton">
      <div className="v360-skeleton-spinner">
        <svg className="v360-circular-progress" viewBox="0 0 100 100">
          <circle
            className="v360-progress-bg"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
          />
          <circle
            className="v360-progress-bar"
            cx="50"
            cy="50"
            r="45"
            fill="none"
            strokeWidth="8"
            strokeDasharray={`${2 * Math.PI * 45}`}
            strokeDashoffset={`${2 * Math.PI * 45 * (1 - progress / 100)}`}
            transform="rotate(-90 50 50)"
          />
        </svg>
        <div className="v360-progress-text">{Math.round(progress)}%</div>
      </div>
      <div className="v360-skeleton-shimmer">
        <div className="v360-shimmer-line"></div>
        <div className="v360-shimmer-line"></div>
        <div className="v360-shimmer-line"></div>
      </div>
      <p className="v360-loading-text">Loading 360° View...</p>
    </div>
  );
};

export default LoadingSkeleton;
