import Image from "next/image";
import Link from "next/link";
import { ICart } from "../model/aprtment-interface";


export default function ApartmentCart({ apartment }: ICart) {

    return (
        <>

            <div className="flex flex-col bg-neutral-800 rounded-xl overflow-hidden border border-neutral-700/50 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                <div className="relative h-48 w-full overflow-hidden">
                    <Image src={apartment.image}
                        alt="..."
                        fill
                        className="object-cover group-hover:scale-110 duration-500"
                    />
                </div>
                <div className="p-5 flex flex-col flex-grow">
                    <h2 className="text-lg font-semibold text-slate-100 line-clamp-1 mb-2">
                        {apartment.title}
                    </h2>

                    <div className="flex items-center gap-3 text-sm text-neutral-400 mb-4">
                        <span>{apartment.rooms} room.</span>
                        <span className="text-neutral-600">|</span>
                        <span>{apartment.area} м²</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-neutral-700/50">
                        <div>
                            <p className="text-xs text-neutral-400 uppercase tracking-wider">Price</p>
                            <p className="text-xl font-bold text-emerald-400">
                                {apartment.price.toLocaleString('ru-RU')} ₽
                            </p>
                        </div>
                        <Link
                            href={`/apartments/${apartment.id}`}
                            className="px-4 py-2 bg-[#FF244A] hover:bg-red-500 text-white text-sm font-medium rounded-lg transition-colors duration-200">
                            View Details
                        </Link>
                    </div>
                </div>
            </div>

        </>
    )
}