import React from 'react'

export default function Ex2() {
    const [name, setName] = React.useState('');
    const [email, setEmail] = React.useState('');
    const [submitted, setSubmitted] = React.useState<{ name: string; email: string } | null>(null)

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault()
        setSubmitted({ name, email })
    }

    return (
        <>
            <form onSubmit={handleSubmit}>
                <h2><b>Thông tin người dùng</b></h2>
                <input
                    type="text"
                    placeholder='Họ tên'
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                />
                <br />
                <input
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    type="email" placeholder='Nhập email' />
                <br />
                <button type='submit'>Gửi</button>
                <br />
                {submitted ? (
                    <div>
                        <b>Họ tên:</b> {submitted.name || <em>(không có)</em>} <br />
                        <b>Email:</b> {submitted.email || <em>(không có)</em>}
                    </div>
                ) : (
                    <div style={{ color: '#666' }}>Thông tin sẽ hiển thị sau khi gửi form.</div>
                )}
            </form >
        </>
    )
}
