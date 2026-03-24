import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import MyFirstComponent from './MyFirstComponent.jsx'
import Header from './Header.jsx'
import SideMenu from './SideMenu.jsx'
import Post from './Post.jsx'
import TagButton from './TagButton.jsx'

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className="App">

      {/* HEADER */}
      <Header />

      <div style={{ display:"flex", justifyContent: "center" }}>

        {/* POSTS & SIDEMENU CONTAINER */}
        <div style={{ display: "flex", width:"60%" }}>

          {/* POSTS CONTAINER */}
          <div style={{ width: "70%" }}>
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
            <Post />
          </div>
          {/* ===== END POSTS CONTAINER ===== */}

          {/* SIDEMENU CONTAINER */}
          <div style={{ width: "30%" }}>
            <SideMenu />
          </div>

        </div>
      </div>

    </div>
  )
}

export default App