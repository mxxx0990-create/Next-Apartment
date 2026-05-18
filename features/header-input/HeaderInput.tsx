import { useState } from "react"
import { Search } from 'lucide-react';





export default function HeaderIput() {
    const [value, setValue] = useState<string>("")

    return(
        <>
        <input 
        placeholder={`${<Search />} Search`}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        />
        </>
    )
}