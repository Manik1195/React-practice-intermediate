export default function Star({click,full,onHover,onLeave,color,size}){
    return (
      <>
        <span
          role="button"
          onClick={click}
          onMouseEnter={onHover}
          onMouseLeave={onLeave}
        >
          {full ? (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill={color}
            >
              <path d="M12 2.5l2.93 5.94 6.56.95-4.75 4.63 1.12 6.53L12 17.77l-5.86 3.08 1.12-6.53L2.5 9.39l6.56-.95L12 2.5z" />
            </svg>
          ) : (
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width={size}
              height={size}
              viewBox="0 0 24 24"
              fill="none"
              stroke={color}
              strokeWidth="2"
            >
              <path d="M12 2.5l2.93 5.94 6.56.95-4.75 4.63 1.12 6.53L12 17.77l-5.86 3.08 1.12-6.53L2.5 9.39l6.56-.95L12 2.5z" />
            </svg>
          )}
        </span>
      </>
    );
}