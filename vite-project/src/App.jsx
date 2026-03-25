// Import du hook useState pour gérer les états
import { useState } from 'react'

// Import des images (pas utilisées ici mais prêtes)
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

// Import du fichier CSS
import './App.css'

// Import des composants
import MyFirstComponent from './MyFirstComponent.jsx'
import Header from './Header.jsx'
import SideMenu from './SideMenu.jsx'
import Post from './Post.jsx'
import Article from './Article.jsx'
import TagButton from './TagButton.jsx'

// Composant principal App
function App() {

  // State (non utilisé ici mais exemple)
  const [count, setCount] = useState(0)

  // Variable pour afficher ou non le menu
  const showCategories = true;

  // Données de test pour les articles
  const firstArticle = `sdfsffsghdhggggggggd`
  const secondArticle = `fqdifdfhiuqdfhqpifhdsifhsfpi`

const tasks = [
  { id: 1, title: "doing my homework" },
  { id: 2, title: "preparing my pfe" },
  { id: 3, title: "reading a book" },
  { id: 4, title: "learning react" },
]

 const myTasksList = tasks.map((task, index) => {
    return (<div style={{background:"orange"}}key={task.id}>
<h2>{task.title}</h2>
    </div>);
  })

  return (
    // Conteneur principal
    <div className="App">

      <div>
        <ul>
          {myTasksList}
        </ul>
      </div>


      {/* ================= ARTICLES (désactivés) ================= */}
      {/*
      Exemple d'utilisation du composant Article avec props + children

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

      {/* ================= HEADER (désactivé) ================= */}
      {/* <Header /> */}

      {/* ================= CONTAINER GLOBAL ================= */}
      {/*<div style={{ display:"flex", justifyContent: "center" }}>

        {/* Conteneur principal (posts + sidebar) */}
       {/* <div style={{ display: "flex", width:"60%" }}>

          {/* ================= POSTS ================= */}
         {/* <div style={{ width: "70%" }}>

            {/* Chaque Post reçoit des props */}
           {/* <Post 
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
          {/* ===== FIN POSTS ===== */}

          {/* ================= SIDEMENU ================= */}
          {/*<div style={{ width: "30%" }}>

            {/* On passe la variable showCategories en props */}
            {/*<AppSideMenu showCategories={showCategories} />

          </div>

        </div>
      </div>*/}
    </div>
  )
}

/* ================= SIDEMENU COMPONENT ================= */

// Composant pour afficher ou non le menu
function AppSideMenu(props){

  // Si showCategories = true → afficher SideMenu
  if(props.showCategories === true){
    return <SideMenu />;
  } 
  // Sinon → ne rien afficher (null)
  else {
    return null;
  }
}

// Export du composant App
export default App