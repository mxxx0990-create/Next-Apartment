import HeaderIput from '@/features/header-input/HeaderInput';
import { House } from 'lucide-react';





export default function Header() {

    return (
        <>
            <header className='fixed top-0 left-0 right-0 h-16 bg-neutral-900 z-50'>

                <div className='flex justify-between'>

                    <div>
                        <House />
                        <h1>
                            Apartment
                        </h1>
                    </div>

                    <div>
                        <HeaderIput />
                    </div>
                </div>

            </header>






        </>
    )
}