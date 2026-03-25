import { useState } from "react";

export default function MyForm() {
  const [formInputs, setFormInputs] = useState({ name: "", email: "", age: "" });

  function handleSubmit(event) {
    event.preventDefault();
    console.log(formInputs.name, formInputs.email, formInputs.age);

    const bodyParam = {
      name: formInputs.name,
      email: formInputs.email,
      age: formInputs.age,
    };
    console.log("Body param:", bodyParam);
  }

  return (
    <form onSubmit={handleSubmit}>
      <h1>MY FORM</h1>

      <label>Name:</label>
      <input
        value={formInputs.name}
        onChange={(event) =>
          setFormInputs({ ...formInputs, name: event.target.value })
        }
      />
      <hr />

      <label>Email:</label>
      <input
        value={formInputs.email}
        onChange={(event) =>
          setFormInputs({ ...formInputs, email: event.target.value })
        }
      />
      <hr />

      <label>Age:</label>
      <input
        value={formInputs.age}
        onChange={(event) =>
          setFormInputs({ ...formInputs, age: event.target.value })
        }
      />
      <hr />

      <input type="submit" />
    </form>
  );
}