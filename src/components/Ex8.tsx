import React, { useReducer } from "react";
type State = {
    name: string;
    email: string;
};

type Action =
    | { type: "SET_NAME"; payload: string }
    | { type: "SET_EMAIL"; payload: string };

function formReducer(state: State, action: Action): State {
    switch (action.type) {
        case "SET_NAME":
            return { ...state, name: action.payload };
        case "SET_EMAIL":
            return { ...state, email: action.payload };
        default:
            return state;
    }
}

export default function UserForm() {
    const [state, dispatch] = useReducer(formReducer, {
        name: "",
        email: "",
    });

    return (
        <div className="max-w-md mx-auto p-6 shadow-lg rounded-lg border">
            <h2 className="text-xl font-bold mb-4 text-center">
                User Information Form
            </h2>

            <div className="mb-4">
                <label className="block mb-1">Tên:</label>
                <input
                    type="text"
                    value={state.name}
                    onChange={(e) =>
                        dispatch({ type: "SET_NAME", payload: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    placeholder="Nhập tên..."
                />
            </div>

            <div className="mb-4">
                <label className="block mb-1">Email:</label>
                <input
                    type="email"
                    value={state.email}
                    onChange={(e) =>
                        dispatch({ type: "SET_EMAIL", payload: e.target.value })
                    }
                    className="w-full p-2 border rounded"
                    placeholder="Nhập email..."
                />
            </div>

            <div className="mt-6 p-4 border rounded bg-gray-50">
                <h3 className="font-semibold mb-2">Thông tin người dùng:</h3>
                <p>
                    <strong>Tên:</strong> {state.name || "(Chưa nhập)"}
                </p>
                <p>
                    <strong>Email:</strong> {state.email || "(Chưa nhập)"}
                </p>
            </div>
        </div>
    );
}
