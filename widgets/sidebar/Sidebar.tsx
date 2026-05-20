'use client'
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import CheckBox from "@/shared/ui/checkbox"
import InputNumber from '@/shared/ui/input-number';
import { useEffect, useState } from 'react';
import useDebounce from '@/shared/dbouns/debouns';



export default function Sidebar() {
    
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter()
    const currentPrice = searchParams.get('price');
    const currentRooms = searchParams.get('rooms');

    const [price, setPrice] = useState<number>(Number(searchParams.get('price') || ''))
     const debounced = useDebounce(price, 300)

     useEffect(() => {
        const params = new URLSearchParams(searchParams)
        

        if (debounced >= 100000) {
            params.set('price', String(debounced))
        } else {
            params.delete('price')
        }
        replace(`${pathname}?${params.toString()}`)
     }, [debounced])

     useEffect(() => {
        console.log(currentPrice);
        
        setPrice(Number(currentPrice || 0));
    }, [currentPrice]);

    const handePrice = async (event:number) => {
      setPrice(event)
  }

    const handeRooms = async (rooms: number, event: React.ChangeEvent<HTMLInputElement>) => {
        const params = new URLSearchParams(searchParams)

        if (event.target.checked) {
            params.set('rooms', String(rooms))
        } else {
            params.delete('rooms')
        }
        replace(`${pathname}?${params.toString()}`)
    }



    return (
        <>
            <aside className="fixed top-16 left-0 w-64 h-[calc(100vh-64px)] bg-neutral-900 border border-neutral-700">
                <div className='flex flex-col px-3 py-3'>
                    <div className='border border-t-0 border-l-0 border-r-0 border-[#FF244A] px-1 mb-3'>
                        <h1 className='text-xl font-extrabold mb-3 '>
                            Search Filtres
                        </h1>
                    </div>

                    <div>
                        <h1 className='text-xl font-bold mb-3'>
                            Price
                        </h1>
                        <InputNumber price={Number(price)} setPrice={handePrice} />
                    </div>

                    <h1 className='text-xl font-bold'>
                        Bedrooms
                    </h1>
                    <div className='flex flex-col py-4 gap-1.5'>

                        <label className='text-xl'>
                            <CheckBox checked={currentRooms === '1'} onChacked={handeRooms.bind(null, 1)} />
                            1 Bedrooms
                        </label>
                        <label className='text-xl'>
                            <CheckBox checked={currentRooms === '2'} onChacked={handeRooms.bind(null, 2)} />
                            2 Bedrooms
                        </label>
                        <label className='text-xl'>
                            <CheckBox checked={currentRooms === '3'} onChacked={handeRooms.bind(null, 3)} />
                            3 Bedrooms
                        </label>
                        <label className='text-xl'>
                            <CheckBox checked={currentRooms === '4'} onChacked={handeRooms.bind(null, 4)} />
                            4 Bedrooms
                        </label>
                    </div>


                </div>
            </aside>
        </>
    )
}