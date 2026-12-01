import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Algorithm from './pages/Algorithm'
import CharacterDetail from './pages/CharacterDetail'
import Cases from './pages/Cases'

// Data router (React Router's recommended setup). Pages change without the browser's page-change animation:
// opening a character is choreographed by the pages themselves (see pages/Algorithm.jsx).
export const router = createBrowserRouter(
  createRoutesFromElements(
    <Route element={<Layout />}>
      <Route path="/" element={<Home />} />
      <Route path="/algorithm" element={<Algorithm />} />
      <Route path="/algorithm/:id" element={<CharacterDetail />} />
      <Route path="/cases" element={<Cases />} />
    </Route>,
  ),
)
