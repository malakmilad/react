
import "./App.css";
import { useAppDispatch, useAppSelector } from "./hooks";
import { incremented } from "./feature/counter/CounterSlice";

function App() {
  const count = useAppSelector((state) => state.counter.value);
  const dispatch = useAppDispatch();
  const handleClick = () => {
    dispatch(incremented());
  };
  return (
    <>
      <div className="card">
      <button onClick={handleClick}>count is {count}</button>
      </div>

    </>
  );
}

export default App;
