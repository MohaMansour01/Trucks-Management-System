import './App.css'
import Dashboard from './components/Dashboard'
import Help from './components/Help'
import Login from './components/Login'
import Notifications from './components/Notifications'
import Receipts from './components/Receipts'
import Search from './components/Search'

function App() {

  return (
    <>
      <Login />
      <Dashboard />
      <Search />
      <Receipts />
      <Notifications />
      <Help />
    </>
  )
}

export default App
