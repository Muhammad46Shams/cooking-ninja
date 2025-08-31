import { Route, Routes } from 'react-router-dom';
import './App.css';

// page components
import Navbar from './components/Navbar'
import Home from './pages/home/Home'
import Create from './pages/create/Create'
import Recipe from './pages/recipe/Recipe'
import Search from './pages/search/Search'


function App() {
  return (
    <div className="App">
       <Navbar />
        <Routes>
          <Route path='/' element={<Home />}>
          </Route>

          <Route path='/create' element={<Create />}>
          </Route>

          <Route path='/search' element={<Search />}>
          </Route>

          <Route path='/recipes/:id' element={<Recipe />}>
          </Route>
        </Routes>
    </div>
  );
}

export default App;
