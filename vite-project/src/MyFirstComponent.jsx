import "./FirstComponentStyle.css";

export default function MyFirstComponent() {

  const x = 10;

  const person = {
    name: "hbb",
    age: 20,
    email: "sousou@gmail.com"
  };

  const elmStyle = {
    backgroundColor: "pink",
    fontSize: "30px",
    boxShadow: "0 10px 10px purple"
  };

  return (
    <div>

      <h1 style={elmStyle}>
        {x + 20 * 70 / 5} -------- Hello world this is a test
      </h1>

      <h2 style={{ backgroundColor: "grey" }}>
        {sayHello()}, i write this to test the component for
      </h2>

      <h1 className={"active redBg"}>
        this is a test to stype in first components style or section
      </h1>

      <h3>{person.name}</h3>

      <h1 className={person.name == "sousou" ? "redBg" : "greenBg"}>
        Check Name
      </h1>

      <h4>
        {person.age} {person.email}
      </h4>

      <button onClick={sayHello}>
        Click me
      </button>

    </div>
  );
}

function sayHello() {
  alert("hello");
}