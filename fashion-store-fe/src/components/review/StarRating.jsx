import React from "react";

const StarRating = ({ value = 0, onChange }) => {
  return (
    <div>
      {[1, 2, 3, 4, 5].map((s) => (
        <span
          key={s}
          style={{
            cursor: "pointer",
            color: s <= value ? "#ffc107" : "#ddd",
            fontSize: 22,
          }}
          onClick={() => onChange(s)}
        >
          ★
        </span>
      ))}
    </div>
  );
};

export default StarRating;
