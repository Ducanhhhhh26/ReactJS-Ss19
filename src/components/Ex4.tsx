import React, { useEffect } from 'react'

export default function Ex4() {
    useEffect(() => {
        document.title = 'Chào mừng bạn đến với trang của chúng tôi'
    }, [])
    return (
        <div>
            <h2><b>Chào mừng đến với trang của chúng tôi</b></h2>
            <input
                onChange={(e) => {
                    document.title = e.target.value
                }}
                type="text"
                placeholder='Nhập tên của bạn'
            />
            <p>Tiêu đề trang của bạn sẽ thay đổi khi bạn tên vào trường trên</p>
        </div>
    )
}
