import { createBrowserRouter, createRoutesFromElements, Route } from 'react-router-dom'
import Layout from './components/Layout'
import Home from './pages/Home'
import Algorithm from './pages/Algorithm'
import CharacterDetail from './pages/CharacterDetail'
import Cases from './pages/Cases'

// A data router: only this kind runs the animated page changes (`viewTransition` on links and navigate),
// e.g. a character card turning into the graph's badge. <BrowserRouter> ignores them and just swaps the page.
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
