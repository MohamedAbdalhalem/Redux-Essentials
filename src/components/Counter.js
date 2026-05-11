import { useSelector, useDispatch } from "react-redux";
import classes from "./Counter.module.css";
import { counterSliceActions } from './../store/counterSlice';
const Counter = () => {
  const dispatch = useDispatch();
  const counter = useSelector((state) => state.counterSlice.counter);
  const show = useSelector((state) => state.counterSlice.showCounter);
  const toggleCounterHandler = () => {
    dispatch(counterSliceActions.toggle());
  };

  const incrementHandler = () => {
    dispatch(counterSliceActions.increment());
  };

  const increaseHandler = () => {
    dispatch(counterSliceActions.increase(20));
  };
  const decrementHandler = () => {
    dispatch(counterSliceActions.decrement());
  };
  return (
    <main className={classes.counter}>
      <h1>Redux Counter</h1>
      {show && <div className={classes.value}>{counter}</div>}
      <div>
        <button onClick={incrementHandler}>Increment</button>
        <button onClick={increaseHandler}>Increase (20)</button>
        <button onClick={decrementHandler}>Decrement</button>
      </div>
      <button onClick={toggleCounterHandler}>Toggle Counter</button>
    </main>
  );
};

export default Counter;
