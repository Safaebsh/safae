// On importe le fichier CSS pour styliser le bouton
import "./TagButtonStyle.css";

// Définition du composant fonctionnel TagButton
// Il reçoit deux props :
// - title : le texte qui sera affiché sur le bouton
// - children : tout contenu supplémentaire à mettre à l'intérieur du bouton (emoji, image, texte)
export default function TagButton({ title, children }) {

  /* 
    Ancien code commenté : 
    Vérifiait si le titre était vide ou null et retournait null pour ne rien afficher
    if (title == null || title == ""){
      return null ;
    }
  */

  return (
    <div>
      { 
        // Vérification si le title est vide ou null
        // Si oui, on affiche un div vide
        // Sinon, on affiche un bouton avec :
        // - le titre
        // - le contenu supplémentaire (children)
        title == null || title == "" 
          ? (<div></div>) 
          : (
            <button className="tagButton">
              {title}      {/* Affiche le texte du bouton */}
              {children}   {/* Affiche le contenu passé comme enfant (emoji, image, etc.) */}
            </button>
          )
      }
    </div>
  );
}