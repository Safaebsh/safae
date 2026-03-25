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
  const showCategories = true;

  {/* */}
  const firstArticle = `sdfsffsghdhggggggggd`
  const secondArticle = `fqdifdfhiuqdfhqpifhdsifhsfpi`
  {/* */}

  return (
    <div className="App">

      {/*
      <Article content={firstArticle} PersonName="Ahmed" email="ahmed@gmail.com" loca="Casablanca"> 
        <h1>Hello world</h1> 
      </Article>

      <Article content={secondArticle} PersonName="sousou" email="sousou@gmail.com" loca="Oujda">
        <div style={{backgroundColor:"purple"}}>fdfgdfsgdf</div>
      </Article>

      <Article PersonName="omar" email="omar@gmail.com" loca="rabat">
        <h5>This is the content </h5> 
        <hr /><hr />
      </Article>
      */}

      {/* HEADER */}
      {/* <Header /> */}

      <div style={{ display:"flex", justifyContent: "center" }}>

        {/* POSTS & SIDEMENU CONTAINER */}
        <div style={{ display: "flex", width:"60%" }}>

          {/* POSTS CONTAINER */}
          <div style={{ width: "70%" }}>

            <Post 
              postName="This is a practice props" 
              postBody="This is a body where I can create a description about a title." 
            />

            <Post 
              postName="React Basics" 
              postBody="Understanding components, props, and state in React is essential." 
            />

            <Post 
              postName="Digital Marketing" 
              postBody="Learn how SEO and social media can boost your business visibility." 
            />

            <Post 
              postName="UI/UX Design" 
              postBody="A good design improves user experience and increases engagement." 
            />

            <Post 
              postName="Artificial Intelligence" 
              postBody="AI is transforming industries like healthcare and communication." 
            />

            <Post 
              postName="Web Development" 
              postBody="Frontend and backend technologies work together to build websites." 
            />

          </div>
          {/* ===== END POSTS CONTAINER ===== */}

          {/* SIDEMENU CONTAINER */}
          <div style={{ width: "30%" }}>
            <AppSideMenu showCategories={showCategories} />
          </div>

        </div>
      </div>
    </div>
  )
}

/* ✅ FIX : recevoir props */
function AppSideMenu(props){
  if(props.showCategories === true){
    return <SideMenu />;
  } else {
    return null;
  }
}

export default App