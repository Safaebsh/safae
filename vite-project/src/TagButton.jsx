import "./TagButtonStyle.css";

export default function TagButton({title  , children}) {
/*  if (title == null || title == ""){
    return null ;
  }*/
  return (
    <div>
    {title == null || title == "" ? (<div></div>): <button className="tagButton">
      {title}
      {children}
    </button>}
    </div>
  );
}