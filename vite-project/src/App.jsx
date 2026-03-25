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

  // Exemple de state (compteur non utilisé ici)
  const [count, setCount] = useState(0)

  // Variable pour afficher ou non le menu latéral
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
  const myTasksList = tasks.map((task, index) => {
    return (
      // Chaque élément doit avoir un key unique
      <div style={{ background: "orange" }} key={task.id}>
        <h2>{task.title}</h2>
      </div>
    );
  })

  //=========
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
 const postsList = posts.map((post) =>{
  return (
    <Post key={post.id} postName={post.postName}/>
  );
 })
  
  return (
    <div className="App">

      {/* ================= LISTE DES TASKS ================= */}
      <div>
        <ul>
          {/* Affichage dynamique des tâches */}
          {myTasksList}
        </ul>
      </div>

      {/* ================= HEADER ================= */}
      <Header />

      {/* ================= CONTAINER GLOBAL ================= */}
      <div style={{ display:"flex", justifyContent: "center" }}>

        {/* Conteneur principal (posts + sidebar) */}
        <div style={{ display: "flex", width:"60%" }}>

          {/* ================= POSTS ================= */}
          <div style={{ width: "70%" }}>

            {postsList}
          </div>
          {/* ===== FIN POSTS ===== */}

          {/* ================= SIDEMENU ================= */}
          <div style={{ width: "30%" }}>

            {/* On passe la variable showCategories en props */}
            <AppSideMenu showCategories={showCategories} />

          </div>

        </div>
      </div>

    </div>
  )
}

/* ================= SIDEMENU COMPONENT ================= */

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

// Export du composant App
export default App