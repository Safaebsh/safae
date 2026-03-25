import "./TagButtonStyle.css";

export default function TagButton({title ="No title" , children}) {
  return (
    <button className="tagButton">
      {title}
      {children}
    </button>
  );
}