import { api } from "@/shared/api/api";
import { IApartment } from "@/shared/interface/apartmen-interface";
import Image from "next/image";
import Link from "next/link";

interface Props {
    params: Promise<{ id: string }>;
}


export default async function ApartmentID({ params }: Props) {

    const { id } = await params

    const res = await api.get(`/apartments/${id}`)
    const apartment: IApartment = res.data

    return (
        <>
            <div>
                {

                    <div key={apartment.id}>
                        <Image src={apartment.image}
                            alt="ALLl"
                            width={1100}
                            height={10}
                            className="object-cover group-hover:scale-110 duration-500 rounded-3xl mb-4"
                        />
                        <div className=" font-bold">
                            <h1 className="text-4xl">
                                {apartment.title}
                            </h1>
                            <p className="text-3xl">
                                ${apartment.price.toLocaleString('en-US')}
                            </p>
                        </div>
                        <div className="flex items-center gap-3 text-2xl text-neutral-400 mb-4">
                            <span>{apartment.rooms} комн.</span>
                            <span className="text-neutral-600">|</span>
                            <span>{apartment.area} м²</span>
                        </div>
                        <p className="text-2xl">
                            {apartment.description}
                        </p>

                    </div>

                }
                <div className="flex justify-end">

                    <Link
                        href="/"
                        className="inline-flex items-center justify-center bg-[#FF244A] hover:bg-red-500 text-white font-medium px-15 py-2.5 rounded-xl transition-colors duration-200"
                    >
                        Back
                    </Link>
                </div>
            </div>

        </>
    )
}