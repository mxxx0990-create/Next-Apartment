
interface IValue {
    value: string;
    setValue: (e: string) => void
}

export default function Input({value, setValue}: IValue) {   

    return(
        <>
        <input 
        placeholder="Search"
        defaultValue={value || ""}
        onChange={(e) => setValue(e.target.value)}
        className='w-70 text-xl rounded-xl px-3 py-1 border-2 border-[#FF244A] active:shadow-blue-600 '
        />
        </>
    )
}