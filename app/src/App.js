import './App.css';
import Navbar from './components/navbar';
import Home from './components/Home';
import About from './components/About';
import Posts from './components/Posts';
import Product from './components/Product';
import Hook from './components/Refs';
import Component1 from './components/Context';
import Reducer from './components/Reduce';
import Test from './Redux2/test';
function App() {
  const users = ['malak', 'loka', '20', 20];
  return (
    // users.map((user) =>
    //   <div className="App">
    //     {user}
    //   </div>
    // )
    <>
      {/* <Navbar /> */}
      {/* <Hook /> */}
      {/* <Component1 /> */}
      {/* <Reducer /> */}
      {/* <Home /> */}
      {/* <About /> */}
      {/* <Posts /> */}
      {/* <Product /> */}
      <Test />
    </>

  );
}

export default App;
