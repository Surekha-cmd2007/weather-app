import { useState } from "react"
import './App.css'

export function App(){
  const [Loc,setLoc]=useState("")
  const [Data,setData]=useState({})
  const [error,seterror]=useState("")
  const [Loading,setLoading]=useState(false)
  

  async function fetchdata(url){
    setLoading(true)
    let res= await fetch(url);
    let result=await  res.json();
    setLoading(false)
    if (result.error){
    seterror("City Not Found...")
   }
    else{
    seterror("")
        }
    setData(result)
    setLoc("")
  }
  const  handlekeyboard=(event)=>{
    if (event.key==='Enter'){
       fetchdata(`http://api.weatherapi.com/v1/current.json?key=69b60c47c0d64963b2e82120261406&q=${Loc}&aqi=yes`)
    }
  }
  return(
    <>
    <center>
       <input type="text" value={Loc} onKeyDown={handlekeyboard} onChange={(e)=>(setLoc(e.target.value))}/> &nbsp; &nbsp; &nbsp;
       
       <button onClick={()=>(fetchdata(`http://api.weatherapi.com/v1/current.json?key=69b60c47c0d64963b2e82120261406&q=${Loc}&aqi=yes`))} >weather</button>
       <h1>{error}</h1>
       {Loading?<h1>Searching weather...</h1>:null}
      <div className="card-container">
        <p>City Name:{Data.location?.name}</p>
        <p>Country:{Data.location?.country}</p>
        <p>Region:{Data.location?.region}</p>
        <p>Humidity:{Data.current?.humidity}%</p>
        <p>Temperature:{Data.current?.temp_c}^0</p>
        <p>Situation:<img src={Data.current?.condition.icon}  /></p>
        <p>Condition:{Data.current?.condition.text} </p>
        <p>LUT:{Data.current?.last_updated}</p>
      </div>
      
     </center>
   
    </>
  )
}