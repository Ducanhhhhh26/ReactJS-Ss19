import React, { useEffect, useRef, useState } from 'react'

export default function Ex6() {
    const [open, setOpen] = useState(false)
    const inputRef = useRef<HTMLInputElement | null>(null)

    useEffect(() => {
        if (open) {
            inputRef.current?.focus()
        }
    }, [open])

    return (
        <div>
            <button onClick={() => setOpen(true)}>Mở Modal</button>

            {open && (
                <div style={{ position: 'fixed', inset: 0, display: 'grid', placeItems: 'center', background: 'rgba(0,0,0,0.4)' }}>
                    <div style={{ background: '#fff', padding: 20, borderRadius: 8, minWidth: 320 }}>
                        <h3>Modal với input</h3>
                        <input ref={inputRef} placeholder="Nhập gì đó..." style={{ width: '90%', padding: 8 }} />
                        <div style={{ marginTop: 12, display: 'flex', gap: 8, justifyContent: 'flex-end' }}>
                            <button onClick={() => {
                                setOpen(false)
                            }}>Đóng</button>
                        </div>
                    </div>
                </div>
            )}
        </div>
    )
}
