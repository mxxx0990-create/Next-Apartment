
interface ICheck {
    onChacked: (one: React.ChangeEvent<HTMLInputElement>) => void
    checked: boolean
}

export default function CheckBox({onChacked, checked}: ICheck) {

    return(
        <>
        <input 
        type="checkbox"
        checked={checked}
        onChange={onChacked}
        className=" accent-[#FF244A]  h-4.5 w-4.5 mr-1"/>
        
        </>
    )
}