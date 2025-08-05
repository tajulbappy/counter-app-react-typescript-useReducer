import React, { useReducer } from "react";

const INCREMENT = "INCREMENT";
const INCREMENTBYNUMBER = "INCREMENTBYNUMBER";
const DECREMENT = "DECREMENT";
const RESET = "RESET";

const initialState = {
  count: 0,
};

type CounterStateType = {
  count: number;
};

type IncrementActionType = {
  type: typeof INCREMENT;
};
type DecrementActionType = {
  type: typeof DECREMENT;
};

type ResetActionType = {
  type: typeof RESET;
};

type IncrementByNumberActionType = {
  type: typeof INCREMENTBYNUMBER;
  payload: number;
};

type CounterActionType =
  | IncrementActionType
  | DecrementActionType
  | ResetActionType
  | IncrementByNumberActionType;

const reducer = (state: CounterStateType, action: CounterActionType) => {
  switch (action.type) {
    case INCREMENT:
      return { count: state.count + 1 };

    case DECREMENT:
      return { count: state.count - 1 };
    case RESET:
      return { count: 0 };

    case INCREMENTBYNUMBER:
      return { count: state.count + action.payload };

    default:
      throw new Error();
  }
};

const UseReducerType = () => {
  const [state, dispatch] = useReducer(reducer, initialState);

  return (
    <div>
      <h1 className="text-warning text-decoration-underline">Counter App</h1>
      <br />
      <h2>Count: {state.count}</h2>
      <button
        type="button"
        className="btn btn-success me-2"
        onClick={() => dispatch({ type: INCREMENT })}
      >
        Increment
      </button>
      <button
        type="button"
        className="btn btn-warning me-2"
        onClick={() => dispatch({ type: DECREMENT })}
      >
        Decrement
      </button>
      <button
        type="button"
        className="btn btn-danger me-2"
        onClick={() => dispatch({ type: RESET })}
      >
        Reset
      </button>
      <button
        type="button"
        className="btn btn-outline-light"
        onClick={() => dispatch({ type: INCREMENTBYNUMBER, payload: 5 })}
      >
        Increment By Number(5)
      </button>
    </div>
  );
};

export default UseReducerType;
