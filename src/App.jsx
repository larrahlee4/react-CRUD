import { useEffect, useState, useRef } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [user, setUser] = useState([]);
  const [editId, setEditId] = useState(null);

  const inputRef = useRef(null);

  useEffect(() => {
    const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
    setUser(storedUsers);
  }, []);

  const saveToLocalStorage = (data) => {
    localStorage.setItem("users", JSON.stringify(data));
  };

  const addUsers = () => {
    if (!name.trim()) return;

    const newUser = {
      id: Date.now(),
      name,
    };

    const updatedUsers = [...user, newUser];
    setUser(updatedUsers);
    saveToLocalStorage(updatedUsers);
    setName("");
    inputRef.current.focus();
  };

  const updateUser = () => {
    const updatedUsers = user.map((u) => u.id === editId ? { ...u, name } : u);
    setUser(updatedUsers);
    saveToLocalStorage(updatedUsers);
    setName("");
    setEditId(null);
  };

  const deleteUser = (id) => {
    const updatedUsers = user.filter((u) => u.id !== id);
    setUser(updatedUsers);
    saveToLocalStorage(updatedUsers);
  };

  return (
    <>
      <div className bg-color="grey" style={{ padding: "10", maxWidth: "400px", margin: "auto" }}>
        <h1>React CRUD with Local Storage</h1>

        <input
          ref={inputRef}
          type="text"
          placeholder="Enter Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        {editId ? (
          <button onClick={updateUser}>Update</button>
        ) : (
          <button onClick={addUsers}>Add</button>
        )}

        <ul>
          {user.map((u) => (
            <li key={u.id}>
              {u.name}
              <button onClick={() => setEditId(u.id)}>Edit</button>
              <button onClick={() => deleteUser(u.id)}>Delete</button>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

export default App;
