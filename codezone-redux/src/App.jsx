
import { useDispatch, useSelector } from 'react-redux'
import './App.css'
import { add ,minus} from './redux/actions/bankActions';
import { useEffect } from 'react';
import getProducts from './redux/reducers/getProducts';

function App() {
  //*to fetch state 
  let state=useSelector(state=>state);
  //*to use dispatch
  let dispatch=useDispatch();
  const handleAdd=()=>{
    //*call action use dispatch
    dispatch(add(100))
  }
  const handleMinus=()=>{
    dispatch(minus(100))
  }
  useEffect(()=>{
   dispatch(getProducts())
  },[dispatch])
  return (
    <>
      <div>{state}</div>
      <button onClick={()=>handleAdd()}>add</button>
      <button onClick={()=>handleMinus()}>minus</button>
    </>
  )
}

export default App
