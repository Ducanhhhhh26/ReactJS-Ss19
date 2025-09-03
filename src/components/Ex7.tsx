import { useReducer } from 'react'

type State = { count: number }
type Action = { type: 'increment' } | { type: 'decrement' }

function reducer(state: State, action: Action): State {
    switch (action.type) {
        case 'increment':
            return { count: state.count + 1 }
        case 'decrement':
            return { count: state.count - 1 }
        default:
            return state
    }
}

export default function Ex7() {
    const [state, dispatch] = useReducer(reducer, { count: 0 })

    return (
        <div style={{ padding: 12 }}>
            <h3>So Dem</h3>
            <div style={{ fontSize: 20, marginBottom: 8 }}>{state.count}</div>
            <div style={{ display: 'flex', gap: 8 }}>
                <button onClick={() => dispatch({ type: 'decrement' })}>Giảm</button>
                <button onClick={() => dispatch({ type: 'increment' })}>Tăng</button>
            </div>
        </div>
    )
}
