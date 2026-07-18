export function TabBtn({num,activeTab,click}){
    return(
        <>
          <button className={num===activeTab?'activeTab':'tab'} onClick={()=>click(num)}>
            Tab {num+1}</button>
        </>
    )
}