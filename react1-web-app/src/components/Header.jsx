import { useState } from "react"
function Header() {
      const name= "Rattanan"
      const [age, setAge] = useState(20)

      function add(){
    setAge(age + 1)
  }

  function subtract(){
    setAge(age - 1)
  }

      return(
    <div>
        <h1>My app</h1>
            <h1>Say Hello! = {name}</h1>
    <p>bra bra</p>
    <h3>อายุ = {age}</h3>

    <button onClick={add}>เพิ่ม</button>
    <button onClick={subtract}>ลด</button>
    </div>
    )
}

export default Header;