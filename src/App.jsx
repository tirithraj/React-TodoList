import React, { useState } from "react";

export default function TodoList() {
  
  const [inputText, setInputText] = useState('');
  const [todos, setTodos] = useState([]);

  const handleAddTodo = (e) => {
    e.preventDefault();
    if(inputText.trim() == '') return false;
    const newTodo = {
      id: Date.now(),
      text: inputText.trim()
    }
    setTodos([...todos, newTodo]);
    setInputText('');
  }

  const handleDeleteTodo = (id) => {
    const updatedTodos = todos.filter((todo) => todo.id != id);
    setTodos(updatedTodos);
  }

  return (
    <div style={{maxWidth:'400px', margin:'20px auto', fontFamily:'sans-serif'}}>
      <h2>My Todo List</h2>

      <form onSubmit={handleAddTodo} style={{display:'flex', gap:'8px', marginBottom:'16px'}}>
        <input 
        type="text" 
        placeholder="Add a New Task..." 
        style={{flex:1, padding:'8px', borderRadius:'4px', border:'1px solid #ccc'}}
        value={inputText}
        onChange={(e)=>setInputText(e.target.value)}
        />
        <button
        type="submit"
        style={{padding:'8px 16px', borderRadius:'4px', border:'none', backgroundColor:'#0070f3', color:'white', cursor:'pointer'}}
        >
          Add
        </button>
      </form>
      {todos.length == 0 ? (
        <p style={{color:'#666', fontStyle:"italic"}}>No tasks yet!</p>
      ): (
        <ul style={{listStyle:"none", padding:0}}>
          {todos.map((todo) => (
            <li key={todo.id}
            style={{
              display:"flex",
              justifyContent:"space-between",
              alignItems:"center",
              padding:"8px",
              borderBottom: "1px solid #eee"
            }}
            >
              <span>{todo.text}</span>
              <button
              onClick={()=>handleDeleteTodo(todo.id)}
              style={{padding:"4px 8px", borderRadius:"4px", border:"none", backgroundColor:"#ff4d4f", color:"white", cursor:"pointer"}}
              >
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
      

    </div>
  );

}