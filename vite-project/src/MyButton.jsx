import { useState } from "react";
let name ="Ahmed";
export default function MyButton() {
  console.log("render");

  // Déclaration de l'état avec useState
  const [name, setName] = useState("Ahmad");

  // Fonction appelée au clic
  function buttonClicked() {
    if(name=="Yarob"){
         setName("Ahmed"); // Met à jour l'état et donc le rendu
    }else{
         setName("Yarob"); // Met à jour l'état et donc le rendu
    }
 
  }

  return (
    <div>
      <button onClick={buttonClicked}>Click Me</button>
      <h1>{name}</h1> {/* Affiche la valeur actuelle */}
    </div>
  );
}