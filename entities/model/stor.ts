import { create } from "zustand";
import { api } from "@/shared/api/api";
import { ProductState, ProductAction } from "@/shared/interface/apartmen-interface";




export const useStor = create<ProductState & ProductAction>((set, get) => ({

    products: [],
    favorits: [],
    search: '',
    filtred: [],


    fetchProduct: async () => {
        try {
            const res = await api.get("/apartments")
            set({products: res.data})
            filtred: res.data
        } catch (error) {
            console.log("err", error)
        }
    },

    addToFavorite: (item) => set((state) => {
        const isExistToFavorite = state.favorits.some(s => s.id === item.id)

        if(isExistToFavorite) {
            return{
                favorits: state.favorits.filter(f => f.id !== item.id)
            }
        }

        return { favorits: [...state.favorits, item]}
    }),

    setSearch: (item) => set({search: item}),

    setFiltred: () => set((state) => {
        const filteredList = state.products.filter(items =>
            items.title.toLowerCase().includes(state.search.toLowerCase())
        )
        return {filtred: filteredList}
    })

   


}))