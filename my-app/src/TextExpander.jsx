import { useState } from "react";
import { Image } from "./Image";


export function TextExpander({ children,words=10,seemore,seeless,source,height,width }) {
  const [seeMore, setSeeMore] = useState(false);
  const displayText=seeMore?children+'...':children.split(' ').slice(0,words).join(' ')+'...'

  return (
    <>
      <div className="text-container">
        <p className="see-more">
          {displayText}
          <button className="see" onClick={() => setSeeMore((p) => !p)}>
            {seeMore ? seeless : seemore}
          </button>
          <Image source={source} height={height} width={width} />
        </p>
      </div>
    </>
  );
}
