import { useState } from 'react'

function App() {
  const [champions, setChampions] =
    useState([])
  const [name, setName] =
    useState("")
  const [hp, setHp] =
    useState("")

  function load() {
    fetch(
      "https://champion-api-do0s.onrender.com/champions"
    )
      .then(r => r.json())
      .then(data =>
        setChampions(data))
  }

  function add() {
    fetch(
      "https://champion-api-do0s.onrender.com/champions",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json"
        },
        body: JSON.stringify({
          name: name,
          hp: Number(hp)
        })
      }
    )
      .then(r => r.json())
      .then(data =>
        setChampions(data))
  }
  function remove (name) {
    fetch("https://champion-api-do0s.onrender.com" + `/champions/${name}`, { method: "DELETE" })
    .then(r => r.json())
    .then(data => setChampions(data))
  }

  return (
    <div>
      <h1>自分のAPI</h1>
      <button onClick={load}>
        読み込む
      </button>
      <div>
        <input
          value={name}
          onChange={e =>
            setName(e.target.value)}
          placeholder="名前"
        />
        <input
          value={hp}
          onChange={e =>
            setHp(e.target.value)}
          placeholder="HP"
        />
        <button onClick={add}>
          追加
        </button>
      </div>
      <ul>
        {champions.map(c => (
          <li key={c.name}>
            {c.name} HP:{c.hp}
            <button onClick={() => remove(c.name)}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default App