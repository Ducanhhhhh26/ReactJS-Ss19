import { useEffect } from 'react'

export default function Ex3() {
    useEffect(() => {
        console.log('Welcome component đã được render lần đầu (mounted).')
    }, [])

    return (
        <div style={{ padding: 16 }}>
            <h2>Xin chào!</h2>
            <p>Chào mừng bạn đến với ứng dụng của chúng tôi.</p>
        </div>
    )
}
