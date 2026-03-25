// ================= IMPORTS =================

// Import du hook useState pour gérer les états dans React
import { useState } from 'react'

// Import des images (préchargées, mais non utilisées ici)
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'

// Import du fichier CSS pour le style global
import './App.css'

// Import des composants créés pour l'application
import MyFirstComponent from './MyFirstComponent.jsx'
import Header from './Header.jsx'
import SideMenu from './SideMenu.jsx'
import Post from './Post.jsx'
import Article from './Article.jsx'
import TagButton from './TagButton.jsx'
import MyButton from './MyButton.jsx'
import MyInput from './MyInput.jsx'
import MyForm  from'./MyForm.jsx'



// ================= COMPOSANT PRINCIPAL =================
function App() {

  // Exemple de state React (non utilisé ici, juste pour démonstration)
  const [count, setCount] = useState(0)

  // Variable pour afficher ou non le menu latéral (SideMenu)
  const showCategories = true;

  // ================= ARTICLES (Données de test) =================
  const firstArticle = `sdfsffsghdhggggggggd`
  const secondArticle = `fqdifdfhiuqdfhqpifhdsifhsfpi`

  // ================= TASKS (tableau d'objets) =================
  const tasks = [
    { id: 1, title: "doing my homework" },
    { id: 2, title: "preparing my pfe" },
    { id: 3, title: "reading a book" },
    { id: 4, title: "learning react" },
  ]

  // ================= MAP (boucle pour afficher les tâches) =================
  const myTasksList = tasks.map((task) => {
    return (
      // Chaque élément doit avoir un key unique pour React
      <div style={{ background: "orange", padding: "5px", margin: "5px 0" }} key={task.id}>
        <h2>{task.title}</h2>
      </div>
    );
  })


  // ================= POSTS (tableau d'objets) =================
  const posts = [  
    {
      id: 1,
      postName: "React Basics",
      postBody: "Learn the fundamentals of React like components, props, and state."
    },
    {
      id: 2,
      postName: "Digital Marketing",
      postBody: "SEO and social media strategies help businesses grow online."
    },
    {
      id: 3,
      postName: "UI/UX Design",
      postBody: "Good design improves user experience and increases engagement."
    },
    {
      id: 4,
      postName: "Artificial Intelligence",
      postBody: "AI is transforming industries like healthcare and communication."
    },
    {
      id: 5,
      postName: "Web Development",
      postBody: "Frontend and backend work together to build modern websites."
    }
  ];

  // Transformation du tableau posts en liste de composants Post
  const postsList = posts.map((post) => {
    return (
      <Post key={post.id} postName={post.postName} postBody={post.postBody}/>
    );
  })
  

  // ================= RENDU JSX =================
  return (
    <div className="App">

{/*===========State with from======*/}
<div style={{paddingTop:"100px"}}><MyForm/></div>

      <br /><br /><br /><br /><br />

      {/*===========State=== with input======*/}
<MyInput/>
{/*===========State== button change name=======*/}
<MyButton/>
      {/* ================= LISTE DES TASKS ================= */}
      <div>
        <ul>
          {myTasksList} {/* Affichage dynamique des tâches */}
        </ul>
      </div>

      {/* ================= HEADER ================= */}
      <Header /> {/* Affiche le header de l'application */}

      {/* ================= CONTAINER GLOBAL ================= */}
      <div style={{ display:"flex", justifyContent: "center" }}>

        {/* Conteneur principal (posts + sidebar) */}
        <div style={{ display: "flex", width:"60%" }}>

          {/* ================= POSTS ================= */}
          <div style={{ width: "70%" }}>
            {postsList} {/* Affiche tous les posts dynamiquement */}
          </div>
          {/* ===== FIN POSTS ===== */}

          {/* ================= SIDEMENU ================= */}
          <div style={{ width: "30%" }}>
            <AppSideMenu showCategories={showCategories} /> {/* Affichage conditionnel du menu */}
          </div>

        </div>
      </div>

    </div>
  )
}


// ================= SIDEMENU COMPONENT =================

// Composant qui décide d'afficher ou non le menu
function AppSideMenu(props){
  // Si showCategories = true → afficher SideMenu
  if(props.showCategories === true){
    return <SideMenu />;
  } 
  // Sinon → ne rien afficher
  else {
    return null;
  }
}


// ================= EXPORT =================
export default App