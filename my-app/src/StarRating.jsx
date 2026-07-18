import { useState } from "react";
import Star from "./Star";
// import PropTypes from 'prop-types'


// StarRating.propTypes={
//   maxRating:PropTypes.number,
//   defaultRating:PropTypes.number.isRequired,
// }
export function StarRating({ maxRating, color = '#07e171',size=20,messages=[], defaultRating=0}) {
  const [rating, setRating] = useState(defaultRating);
  const [tempRating, setTempRating] = useState(0);
  function onHover(i) {
    setTempRating(i + 1);
  }
  function onLeave() {
    setTempRating(0);
  }
  return (
    <>
      <div
        style={{
          display: "flex",
          width: "350px",
          borderRadius: "20px",
          margin: "auto",
          padding: "10px",
          justifyContent: "center",
          alignItems: "center",
          gap: "20px",
          backgroundColor: "#25262d",
          color: color,
        }}
      >
        <div style={{ display: "flex", gap: "5px" }}>
          {Array.from({ length: maxRating }, (_, i) => (
            <Star
              key={i}
              click={() => setRating(i + 1)}
              onHover={() => onHover(i)}
              onLeave={onLeave}
              full={tempRating > 0 ? tempRating >= i + 1 : rating >= i + 1}
              color={color}
              size={size}
            />
          ))}
        </div>
        <div style={{ margin: "0px", padding: "0px", boxSizing: "border-box" }}>
          {tempRating > 0 ? <p style={{fontSize:`${size}px`}}>
            {messages.length===maxRating?messages[tempRating-1]:tempRating || ""}</p>
           : <p style={{fontSize:`${size}px`}}>
            {messages.length===maxRating?messages[rating-1]:rating || ""}</p>}
        </div>
      </div>
    </>
  );
}