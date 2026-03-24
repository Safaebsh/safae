export default function MyFirstComponent(){
    const x = 10 ;
    const person ={
        name :"sousou",
        age:20,
        email :"sousou@gmail.com"
    };
    const elmStyle={
        backgroundColor:"pink",
        fontSize:"30px",
boxShadow:"0 10px 10px purple"

    }
  return (
    <div>
          <h1 style={elmStyle}> {x+20*70/5}--------Hello world this is a test</h1>
<h2 style={{backgroundColor:"red"}}>{sayHello()}    ,i write this to test the component for   </h2> 
<h3>{person.name} </h3> 
<h4>{person.age}  {person.email}</h4>
<button onClick={sayHello}>Click me</button>
    </div>
  );
}


function sayHello(){
    alert("hello");

}