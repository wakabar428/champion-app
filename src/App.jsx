import { useState } from 'react'
function App() {
  const [name, setName] = useState("")
  const [champion, setChampion] = useState(null)
  const [error, setError] = useState("")
  function search() {
    if (!name) {
      setError("名前を入力してね")
      return
    }
    setError("")
    fetch("https://ddragon.leagueoflegends.com" + "/cdn/14.24.1/data/ja_JP" + `/champion/${name}.json`)
      .then(response => response.json())
      .then(data => {
        setChampion(data.data[name])
      })
      .catch(() => {
        setChampion(null)
        setError("見つかりません")
      })
  }
  return (
    <div>
      <h1>lol検索 React版</h1>
      <input value={name} onChange={(e) => setName(e.target.value)} placeholder="Ornn" 
      onKeyDown={(e) => {
        if (e.key === "Enter") {
          search()
        }
      }} />
      <button onClick={search}>検索</button>
      <p>{error}</p>
      {champion && (
        <div>
          <h2>{champion.name}</h2>
          <p>{champion.title}</p>
          <p>{champion.tags.map(tag => `#${tag}`).join(" / ")}</p>
          <p>{champion.blurb}</p>
          <p>HP: {champion.stats.hp}</p>
          <p>MP: {champion.stats.mp}</p>
          <p>
            防御: {champion.stats.armor}
          </p>
          <p>
            魔法防御:
            {champion.stats.spellblock}
          </p>
          <p>
            攻撃力:
            {champion.stats.attackdamage}
          </p>
          <p>
            攻撃速度:
            {champion.stats.attackspeed}
          </p>
          <p>
            移動速度:
            {champion.stats.movespeed}
          </p>
          <p>
            射程:
            {champion.stats.attackrange}
          </p>

          <img src={"https://ddragon.leagueoflegends.com" + "/cdn/14.24.1/img/champion/" + `${name}.png`} alt={champion.name} />
        </div>
      )}
    </div>
  )
}
export default App