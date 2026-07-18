import {  useState } from "react"

export function Tab({item}){
    const [showDetails,setShowDetails]=useState(true)
    const [likes,setLikes]=useState(0)
    function handleUndo(){
        setShowDetails(false)
        setLikes(0)
    }
    function handleUndoLater(){
        setTimeout(handleUndo,2000)

    }
  
    
    return (
      <>
        <div className="tab-container">
          <p className="summary">{item.summary}</p>
          {showDetails && <p className="tab-details">{item.details}</p>}
          <div className="like-btn">
            <button
              className="showDetails"
              onClick={() => setShowDetails((p) => !p)}
            >
              {showDetails ? "Hide Details" : "Show Details"}
            </button>
            <div className="btn-like">
              <span>{likes} 💗</span>
              <button
                className="single-like"
                onClick={() => setLikes(likes + 1)}
              >
                +{" "}
              </button>
              <button
                className="single-like"
                onClick={() => setLikes((p) => p + 3)}
              >
                +++{" "}
              </button>
              </div>
            </div>
            <div className="undo-btns">
              <button className="undo" onClick={handleUndo}>
                undo
              </button>
              <button className="undo" onClick={handleUndoLater}>
                undo 2 secs
              </button>
          </div>
        </div>
      </>
    );
}