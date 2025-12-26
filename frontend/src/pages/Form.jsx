import { useState } from "react";
function Form(){
    const [name, setName] = useState("");
    return (
        <>
        <input type = "text"
        placeholder = "Enter name"
        onChange = {(e) => setName(e.target.value)}/>
        
        <hr />
        <input type ="password" placeholder = "Enter number" />
           <hr />
        <input type ="email"placeholder ="Email Td" />
        <p> your name:{name} </p>
        
    </>
    );
}
export default Form;