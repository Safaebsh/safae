// On importe le composant TagButton qui sera utilisé pour créer chaque bouton de catégorie
import TagButton from "./TagButton";

// Définition du composant fonctionnel SideMenu qui représente le menu latéral
export default function SideMenu() {

  // Création d'un tableau "categories" qui contient toutes les catégories à afficher dans le menu
  const categories = [
    {
      uniqueId: 1,            // Identifiant unique utilisé par React pour le key
      title: "Most Read",      // Titre du bouton
      c: (                     // Contenu affiché à l'intérieur du bouton
        <div>
          <span>🚀🚀🚀🚀🚀</span>  {/* Ici on utilise des emojis pour illustrer la catégorie */}
        </div>
      )
    },
    {
      uniqueId: 2,
      title: "Trending",
      c: (
        <div>
          <span>🔥🔥🔥🔥</span>  {/* Emojis pour représenter ce qui est "tendance" */}
        </div>
      )
    },
    {
      uniqueId: 3,
      title: "New",
      c: (
        <> 
          <h3> Click Here</h3>   {/* Titre ou instruction à l'intérieur du bouton */}
          <span>💡</span>       {/* Emoji pour représenter une idée ou nouveauté */}
        </>
      )
    },
    {
      uniqueId: 4,
      title: "Recommended",
      c: (
        <div>
          <img 
            style={{width:"100%", height:"50%"}} 
            src="https://imgs.search.brave.com/XlnwOZNk_kpCoM56CZ9t8y-iNQIhq0KwmU7k3fd-SAM/rs:fit:860:0:0:0/g:ce/aHR0cHM6Ly9saDMu/Z29vZ2xldXNlcmNv/bnRlbnQuY29tL1FY/eXROSEZIRmdJSHJ5/QzdNaDBGYklnWUtI/TnJNT0RrdnpRVDBp/SVYzdXUwQzlVdDlM/TklNNWY1aWN3eFQ5/cU1Td1lJaVIySGFC/QjQ1UzFuVzVxRGF4/S2F5d0tqYjJUc0U0/TE1CbU8tbE1ydlhP/cTRhNk09dzE0NDAt/aDgxMC1uLW51" 
            alt="" 
          />  {/* Image pour représenter visuellement la recommandation */}
        </div>
      )
    }
  ];

  // On parcourt le tableau "categories" et on crée un TagButton pour chaque catégorie
  const categoriesList = categories.map((cat)=>{
    return (
      <TagButton key={cat.uniqueId} title={cat.title}>
        {cat.c}  {/* On place le contenu spécifique de la catégorie à l'intérieur du bouton */}
      </TagButton>
    )
  })

  // Retour du JSX du menu latéral
  return (
    <div
      style={{
        margin: "25px",         // Espace autour du menu
        border: "solid teal 5px"  // Bordure colorée pour visualiser le menu
      }}
    >
      {categoriesList}   {/* Affiche tous les boutons générés à partir du tableau */}
      
      {/* 
        Ancien code commenté : Exemple manuel d'ajout de chaque TagButton
        Il a été remplacé par la génération automatique avec map() pour rendre le code plus propre
      */}
    </div>
  );
}