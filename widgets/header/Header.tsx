'use client'
import { useSearchParams, usePathname, useRouter } from 'next/navigation';
import Input from '@/shared/ui/input';
import { House } from 'lucide-react';
import Link from 'next/link';
import { useEffect, useState } from 'react';
import useDebounce from '@/shared/dbouns/debouns';





export default function Header() {

    
    const searchParams = useSearchParams();
    const pathname = usePathname();
    const { replace } = useRouter();
    
    const [value, setValue] = useState<string>(searchParams.get('query') || '')

    const debounced = useDebounce(value, 300)

    useEffect(() => {
         const params = new URLSearchParams(searchParams)
         const trimmed = debounced.trim()
        if(trimmed) {
            params.set('query', trimmed)
        } else {
            params.delete('query')
        }
        replace(`${pathname}?${params.toString()}`);
    }, [debounced, pathname, replace])
    
   

    return (
        <>
            <header className='fixed top-0 left-0 right-0 h-16  bg-neutral-900 z-50 border border-neutral-700'>

                <div className='flex justify-between py-2 px-2'>

                    <Link href={"/"} className='flex'>
                        <House className='text-[#FF244A] w-12 h-11' />
                        <div>

                            <h1 className='font-extrabold text-xl'>
                                Apartment
                            </h1>
                            <p className='text-sm'>
                                Premium Real Estate
                            </p>
                        </div>
                    </Link>

                    <div>
                        <Input value={value} setValue={setValue} />
                    </div>
                    <div className='mr-44'>

                    </div>
                </div>

            </header>






        </>
    )
}