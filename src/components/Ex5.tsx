import React, { useState, useEffect } from "react";

export default function Timer() {
    const [count, setCount] = useState(0);

    useEffect(() => {
        console.log("⏳ Timer bắt đầu");
        const intervalId = setInterval(() => {
            setCount((prev) => prev + 1);
        }, 1000);
        return () => {
            console.log("🧹 Dọn dẹp Timer");
            clearInterval(intervalId);
        };
    }, []);

    return (
        <div>
            <h2>Bộ đếm thời gian</h2>
            <p>Giây đã trôi qua: {count}</p>
        </div>
    );
}
