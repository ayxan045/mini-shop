interface StarRatingProps {
  rating: number;
  size?: 'sm' | 'md';
}

const StarRating: React.FC<StarRatingProps> = ({ rating, size = 'sm' }) => {
  const starSize = size === 'sm' ? 'text-xs' : 'text-sm';
  return (
    <div className={`flex items-center gap-0.5 ${starSize}`}>
      {[1, 2, 3, 4, 5].map((star) => (
        <span
          key={star}
          className={star <= Math.round(rating) ? 'text-gold' : 'text-gray-300'}
        >
          ★
        </span>
      ))}
      <span className="text-gray-400 ml-1 text-xs">({rating.toFixed(1)})</span>
    </div>
  );
};

export default StarRating;
