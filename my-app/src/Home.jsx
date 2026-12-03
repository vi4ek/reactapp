import './Home.css'

export default function Home() {
  const handleSubmit = () => {
    window.location.href = 'profile.html'
  }

  return (
    <div className="home-container">
      <h1>Home Page</h1>
      <input type="text" name="email" id="email" placeholder="email" />
      <input type="password" name="password" id="password" placeholder="password" />
      <button onClick={handleSubmit}>submit</button>
    </div>
  )
}
