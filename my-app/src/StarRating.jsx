export function StarRating({maxRating=5}){
    return(
        <>
        <div style={{display:'flex', width:'300px', borderRadius:'20px',margin:'auto',justifyContent:'center',alignItems:'center',gap:'20px', backgroundColor:'black',color:'yellow'}}>
            <div style={{display:'flex',gap:'5px'}}>
                {Array.from({length:maxRating},(_,i)=>(
                    <span>S{i+1}</span>
                ))}
            </div>
            <p>10</p>
        </div>
        </>
    )
}