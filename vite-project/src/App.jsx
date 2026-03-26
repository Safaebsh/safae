import { useState } from 'react';
import './App.css'; 
import MyForm from './MyForm.jsx'; 
import MyInput from './MyInput.jsx'; 
import MyButton from './MyButton.jsx'; 
import Header from './Header.jsx'; 
import SideMenu from './SideMenu.jsx'; 
import Post from './Post.jsx';
function App() {

const [count ,setCount]=useState(0);
function handlePlusClick(){
  setCount(count+1);
 setCount((c)=>{
  return c+1;

  });
}
return (
    <div className="App">
      <h1>The count is : {count}</h1>
      <button onClick={handlePlusClick}>+</button>
</div>
     );
}

export default App;