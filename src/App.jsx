import { Routes, Route, Navigate } from 'react-router-dom'
import PageLayout from './PageLayout.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/dark" replace />} />
      <Route path="/white" element={<PageLayout theme="light" />} />
      <Route path="/dark" element={<PageLayout theme="dark" />} />
      <Route path="*" element={<Navigate to="/white" replace />} />
    </Routes>
  )
}