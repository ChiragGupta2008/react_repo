import React, {useState} from "react";
function ContactForm(){
    const[name, setName]= useState("");
    const[email, setEmail]= useState("");
    function handleSubmit (event){
        event.preventDefault();
        alert ("Submitted:" + name +"," + email);
    }
    return(
        <form onSubmit={handleSubmit}>
            <label>Name:</label>
            <input type="text" value={name} onChange={function (e) {setName(e.target.value);}}/>
            <br />
            <label>Email: </label>
            <input type="email" value={email} onChange={function (e) { setEmail(e.target.value);}}/>
            <button type="submit">Submit</button>
        </form>
    );
}
export default ContactForm;