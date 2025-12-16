import { useState } from "react"
function AgeComponents() {

     const [data, setData] = useState([
    {id:1, name:"Rattanan", gender:"ชาย"},
    {id:2, name:"Seksan", gender:"ชาย"}
  ])
  const [show, setShow] = useState(true)
    return(
        <div>
          <h1>จำนวนประชากร {data.length}</h1>
    <button onClick={()=>setShow(!show)}>{show ? "ซ่อน" : "แสดง"}</button>

    <ul>
      {show && data.map((item) => (
      <li key={item.id}> {item.id} | {item.name} | {item.gender}</li>
      ))}
    </ul>
</div>
    
    )
}

export default AgeComponents;