import Stopwatch from './components/Stopwatch'
import './App.css'
import Header from './components/Header'
import Footer from './components/Footer'
function App() {

  return (
    <div className='min-h-screen bg-white dark:bg-[#111827] text-gray-800 dark:text-white'>
      <Header />
      <Stopwatch />
      <Footer />
    </div>
  )
}

export default App
