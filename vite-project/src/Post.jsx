// Définition du composant fonctionnel Post
// Il reçoit deux props :
// - postName : le titre du post (par défaut "No title" si aucune valeur n'est passée)
// - postBody : le contenu du post (par défaut "No Body" si aucune valeur n'est passée)
export default function Post({ postName = "No title", postBody = "No Body" }) {
    return (
        // Conteneur principal du post avec un style inline
        <div style={{
            padding: "10px",          // Espace intérieur autour du contenu
            border: "solid teal 5px", // Bordure colorée pour visualiser le post
            margin: "25px",           // Espace extérieur entre les posts
        }}> 
            {/* Affiche le titre du post */}
            <h2>{postName}</h2>
            
            {/* Ligne horizontale pour séparer le titre du contenu */}
            <hr />

            {/* Affiche le contenu du post */}
            <p>{postBody}</p>
        </div>
    );
}