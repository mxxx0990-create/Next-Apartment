
interface IPrice {
    price: number ;
    setPrice: (e: number) => void
}

export default function InputNumber({price, setPrice}: IPrice) {

    return (
        <>
            <div>

                <input
                    type="number"
                    placeholder="Price from 100000"
                    value={price ? price : ""}
                    onChange={(e) => setPrice(Number(e.target.value))}
                    className='w-55 text-xl rounded-xl px-3 py-1 border-2 border-[#FF244A] active:shadow-blue-600 mb-6'
                />

            </div>
        </>
    )
}