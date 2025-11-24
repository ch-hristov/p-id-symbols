import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import HomePage from './pages/HomePage'
import WizardPage from './pages/WizardPage'
import EditorPage from './pages/EditorPage'
import ProjectsPage from './pages/ProjectsPage'

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/projects" element={<ProjectsPage />} />
          <Route path="/wizard/:projectId?" element={<WizardPage />} />
          <Route path="/editor/:pidId" element={<EditorPage />} />
        </Routes>
      </div>
    </Router>
  )
}

export default App
