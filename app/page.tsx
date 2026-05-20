import ApartmentCart from "@/entities/apartment/ui/apartment-cart"
import { api } from "@/shared/api/api"
import { IApartment } from "@/shared/interface/apartmen-interface"
import { notFound } from "next/navigation"
import ApartmentsList from "@/features/apartmenlict"



interface PageProps {
    searchParams: Promise<{ query?: string, rooms: string, price: number }>
}

export default async function Apartments({ searchParams }: PageProps) {

    const { query, rooms, price } = await searchParams


    const params = new URLSearchParams();
    if (query) params.set('title', query)
    if (rooms) params.set('rooms', rooms)
    if (price) params.set('price', String(price))

    const res = await api.get("/apartments")
    const apartment: IApartment[] = res.data


    const getData = () => {
        let filtered: IApartment[] = apartment;
        if (rooms) {
            filtered = apartment.filter(a => a.rooms === Number(rooms));
        };

        if (query) {
            const filterData = rooms ? filtered : apartment;
            filtered = filterData.filter(f => f.title.toLocaleLowerCase().includes(String(query).toLowerCase()))
        }

        if(price) {
            const filterPrice = rooms || query ? filtered : apartment
            filtered = filterPrice.filter(f => f.price >= Number(price))
        }

        return filtered;
    }

    const filteredApartments = getData()
    if(filteredApartments.length === 0) {
        // notFound()
        return "Could not find the requested Apartment."
    }



    return (
        <>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {
                    filteredApartments.map(items => <ApartmentCart key={items.id} apartment={items} />)
                }
            </div>

        </>
    )
}