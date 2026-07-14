import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
// import './index.css'
// import App from './App.jsx'
import { StarRating } from './StarRating.jsx'

createRoot(document.getElementById("root")).render(
  <StrictMode>
    {/* <App /> */}
    <div style={{display:'flex',flexDirection:'column',gap:'20px'}}>
    <StarRating maxRating={5}  />
    <StarRating maxRating={10} />
    <StarRating  />
    </div>
  </StrictMode>,
);
