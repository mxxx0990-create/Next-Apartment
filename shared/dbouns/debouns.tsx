'use client'

import { useEffect, useState } from "react"


export default function useDebounce<T>(value: T, time: number) {

    const [debouns, setDebouns] = useState<T>(value)

    useEffect(() => {
        const timer = setTimeout(() => {
            setDebouns(value)
        }, time)

        return () => {
            clearTimeout(timer)
        }
    }, [value, time])

    return debouns
}