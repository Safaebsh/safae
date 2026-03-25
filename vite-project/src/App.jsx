import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import MyFirstComponent from './MyFirstComponent.jsx'
import Header from './Header.jsx'
import SideMenu from './SideMenu.jsx'
import Post from './Post.jsx'
import Article from './Article.jsx'
import TagButton from './TagButton.jsx'
function App() {
  const [count, setCount] = useState(0)

const firstArticle =`sdfsffsghdh
ggggggggdflsdfmsldojffsodfjgggggggggdflsdfmsldojffsodfj
gggggggggdflsdfmsldojffsodfjgggggggggdflsdfmsldojffsodfjgggggggggdflsdfmsldojffsodfj`

const secondArticle =`sdslikhpodsif sqljqgfpidsfhbcnsd cfmdsfihspdifhsdnf
q dqkshfqdsfousdfb^fdqfbujdsbcnq 
fqdifdfhiuqdfhqpifhdsifhsfpi`


  return (
    <div className="App">

<Article content={firstArticle} PersonName="Ahmed" email="ahmed@gmail.com" loca="Casablanca"> <h1>Hello world</h1> </Article>
<Article content={secondArticle} PersonName="sousou"  email="sousou@gmail.com" loca="Oujda"><div style={{backgroundColor:"purple"}}>fdfgdfsgdf</div></Article>
<Article  PersonName="omar"  email="omar@gmail.com" loca="rabat"><h5>This is the content </h5> <hr /><hr /></Article>





      {/* HEADER 
      <Header />

      <div style={{ display:"flex", justifyContent: "center" }}>

        {/* POSTS & SIDEMENU CONTAINER 
        <div style={{ display: "flex", width:"60%" }}>

          {/* POSTS CONTAINER 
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
          {/* ===== END POSTS CONTAINER ===== 

          {/* SIDEMENU CONTAINER 
          <div style={{ width: "30%" }}>
            <SideMenu />
          </div>

        </div>
      </div>
*/}
    </div>
  )
}

export default App