export interface IApartment {
    id: string
    title: string
    price: number
    rooms: number
    area: number
    image: string
    description?: string
}


export interface ProductState {
    products: IApartment[];
    favorits: IApartment[];
    search: string;
    filtred: IApartment[]
}

export interface ProductAction {
    fetchProduct: () => Promise<void>;
    addToFavorite: (item: IApartment) => void;
    setSearch: (item: string) => void;
    setFiltred: () => void

}