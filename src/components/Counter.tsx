import React, {useReducer} from 'react';

const initialState = { count : 0}

function reducer(state : any, action : any){
    switch(action.type){
        case 'increment': return {count : state.count + 1}
        case 'increment': return {count : state.count + 1}
        default: return state;
    }
}


export default function Counter (){
    const [state, dispatch] = useReducer(reducer, initialState);

    return (
        <div>
            <p>Count : {state.count}</p>
            <button onClick={()=>dispatch({type:'increment'})}>Increment</button>
            <button onClick={()=>dispatch({type:'decrement'})}>Decrement</button>
        </div>
    )
}