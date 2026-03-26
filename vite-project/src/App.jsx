import { useState } from 'react';
import './App.css'; import MyForm from './MyForm.jsx'; import MyInput from './MyInput.jsx'; import MyButton from './MyButton.jsx'; import Header from './Header.jsx'; import SideMenu from './SideMenu.jsx'; import Post from './Post.jsx';
function App() {

  // ================= DEVICES STATE =================
  const [devices, setDevices] = useState([
    { id: 1, name: "iphone" },
    { id: 2, name: "mac" },
    { id: 3, name: "samsung" },
    { id: 4, name: "huawei" }
  ]);

  const [deviceNameInputValue, setDeviceNameInputValue] = useState("");

  // ================= DELETE =================
  function handleDeleteClick(id) {
    const newDevices = devices.filter(device => device.id !== id);
    setDevices(newDevices);
  }
//====================EDIT==================
function handleEditClick(id){
  const newDevices = devices.map((device) => {
    if(device.id === id){
      return { ...device, name: device.name + "0" }; // ✅ retourner un objet
    } else {
      return device;
    }
  });

  setDevices(newDevices);
}
  // ================= ADD =================
function handleAddOnClick() {
  if (deviceNameInputValue.trim() === "") return;

  const newDevice = {
    id: Date.now(), // ✅ ID unique
    name: deviceNameInputValue
  };

  setDevices([...devices, newDevice]);
  setDeviceNameInputValue("");
}

  // ================= LIST =================
  const devicesList = devices.map((device) => (
   <li key={device.id}>
  {device.name}
  <button onClick={() => handleDeleteClick(device.id)}>Delete</button>
  <button onClick={() => handleEditClick(device.id)} style={{ marginLeft: "10px" }}>
    Edit
  </button>
</li>
  ));

  // ================= JSX =================
  return (
    <div className="App">

      <div style={{ marginTop: "30px", fontSize: "25px" }}>
        <ul>{devicesList}</ul>

        <div>
          <input
            type="text"
            value={deviceNameInputValue}
            onChange={(e) => setDeviceNameInputValue(e.target.value)}
          />
          <button onClick={handleAddOnClick}>Ajouter</button>
        </div>
      </div>

    </div>
  );
}

export default App;