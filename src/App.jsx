import './App.css'
import NameList from './components/NameList'
import HelloButton from './components/HelloButton'
import Badge from './components/Badge'
import UserCard from './components/UserCard'
import TitleEffect from './components/TitleEffect'
import Greeting from './components/Greeting'

function App() {
  const names = ['Andi', 'Budi', 'Citra', 'Dewi', 'Eko']
  const namaUser = 'Rina'

  return (
    <main className="container">
      <h1>Component &amp; Event</h1>

      <section className="card">
        <h2>1. Daftar Nama</h2>
        <NameList names={names} />
      </section>

      <section className="card">
        <h2>2. Button Component &amp; Event Handling</h2>
        <HelloButton />
      </section>

      <h1>State</h1>

      <section className="card">
        <h2>1. Badge &amp; Conditional Rendering</h2>
        <Badge />
      </section>

      <section className="card">
        <h2>2. Card &amp; State Object</h2>
        <UserCard />
      </section>

      <h1>Effect &amp; Props</h1>

      <section className="card">
        <h2>1. Side Effect (useEffect)</h2>
        <TitleEffect />
      </section>

      <section className="card">
        <h2>2. Props (Parent ke Child)</h2>
        <Greeting nama={namaUser} />
      </section>
    </main>
  )
}

export default App
