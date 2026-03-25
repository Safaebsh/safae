import { useState } from "react";

export default function MyForm() {
  const [formInputs, setFormInputs] = useState({
    name: "",
    email: "",
    age: "",
    generalInfo: "",
    isStudent: false,
    country: "",
    gender: "", // ajout du radio dans l'état
  });

  function handleSubmit(event) {
    event.preventDefault();
    console.log(
      formInputs.name,
      formInputs.email,
      formInputs.age,
      formInputs.generalInfo,
      formInputs.isStudent,
      formInputs.country,
      formInputs.gender
    );

    const bodyParam = { ...formInputs };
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

      <label>General info:</label>
      <textarea
        value={formInputs.generalInfo}
        onChange={(event) =>
          setFormInputs({ ...formInputs, generalInfo: event.target.value })
        }
      />
      <hr />

      <label>Are you a student:</label>
      <input
        type="checkbox"
        checked={formInputs.isStudent}
        onChange={(event) =>
          setFormInputs({ ...formInputs, isStudent: event.target.checked })
        }
      />
      <hr />

      <label>Country:</label>
      <select
        value={formInputs.country}
        onChange={(event) =>
          setFormInputs({ ...formInputs, country: event.target.value })
        }
      >
        <option value="">--Select--</option>
        <option value="Maroc">Maroc</option>
        <option value="France">France</option>
        <option value="Italie">Italie</option>
      </select>
      <hr />

      <label>Gender:</label>
      <input
        type="radio"
        name="gender"
        value="Male"
        checked={formInputs.gender === "Male"}
        onChange={(event) =>
          setFormInputs({ ...formInputs, gender: event.target.value })
        }
      /> Male
      <input
        type="radio"
        name="gender"
        value="Female"
        checked={formInputs.gender === "Female"}
        onChange={(event) =>
          setFormInputs({ ...formInputs, gender: event.target.value })
        }
      /> Female
      <hr />

      <input type="submit" />
    </form>
  );
}