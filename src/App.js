import logo from './logo.svg';
import './App.css';
import 'bootstrap/dist/css/bootstrap.min.css';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import Signup from './components/Signup';
import Signin from './components/signin';
import Addproduct from './components/Addproduct';
import Getproducts from './components/Getproducts';
import Makepayment from './components/Makepayment';
function App() {
  return (
    <BrowserRouter>

      <div className="App">
        <header className="App-header quintessential-regular " >
          <h1 >welcome to soko garden </h1>
        </header>
        <nav>
          <Link to="/signup" className='btn btn-dark m-2'>signup</Link>
          <Link to="/signin" className='btn btn-dark m-2'>signin</Link>
          <Link to="/addproduct" className='btn btn-dark m-2'>addproduct</Link>
          <Link to="/" className='btn btn-dark m-2'>getproduct</Link>
          



        </nav>
        <Routes>
          <Route path='/' element={<Getproducts/>} />
          <Route path='/signup' element={<Signup />} />
          <Route path='/signin' element={<Signin />} />
          <Route path='/addproduct' element={<Addproduct />} />
          <Route path='/makepayment' element={<Makepayment />} />


        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
