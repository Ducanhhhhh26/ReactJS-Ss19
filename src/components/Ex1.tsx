// import React, { useState } from 'react';

// export default function CheckInputLength() {
//   const [input, setInput] = useState('');

//   return (
//     <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
//       <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
//       <input
//         type="text"
//         value={input}
//         onChange={e => setInput(e.target.value)}
//         placeholder="Nhập vào đây"
//         style={{ width: '100%', padding: 8, marginBottom: 12, fontSize: 16 }}
//       />
//       {input.length > 5 && (
//         <div style={{ color: 'red', background: '#ffeaea', padding: 8, borderRadius: 4 }}>
//           Chuỗi nhập vào dài hơn 5 ký tự!
//         </div>
//       )}
//     </div>
//   );
// }
import React, { useState } from 'react';
export default function Ex1() {
    const [input, setInput] = useState('');
    return (
        <div style={{ maxWidth: 400, margin: '40px auto', padding: 24, borderRadius: 8, boxShadow: '0 2px 8px #eee' }}>
            <h2>Kiểm tra độ dài chuỗi nhập vào</h2>
            <input
                type="text"
                value={input}
                onChange={e => setInput(e.target.value)}
                placeholder="Nhập vào đây"
                style={{ width: '90%', padding: 8, marginBottom: 12, fontSize: 16 }}
            />
            {input.length > 5 && (
                <div style={{ color: 'red', background: '#ffeaea', padding: 8, borderRadius: 4 }}>
                    Chuỗi nhập vào dài hơn 5 ký tự!
                </div>
            )}
        </div>
    );
}