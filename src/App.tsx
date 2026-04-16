import { useState } from 'react'
import Dashboard from './components/Dashboard/Dashboard'
import './App.css'

function App() {
  const [currentView, setCurrentView] = useState('home');
  const [selectedLevel, setSelectedLevel] = useState<string | null>(null);

  return (
    <Dashboard 
      currentView={currentView} 
      onViewChange={setCurrentView} 
      selectedLevel={selectedLevel}
      onLevelChange={setSelectedLevel}
    />
  )
}

export default App
