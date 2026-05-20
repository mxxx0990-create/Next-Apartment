import { api } from "@/shared/api/api";


export default async function Loading() {

    const respons = await api.get("/apartments")
    const res = respons.data

    const skeletons = Array(res.length).fill(0);

    return (
        <>
            <div className="animate-pulse">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {
                        skeletons.map((_, s) => (
                            <div key={s}
                                className="flex flex-col bg-neutral-800 rounded-xl overflow-hidden border border-neutral-700/50 shadow-lg hover:shadow-2xl transition-all duration-300 group">
                                <div className="relative h-48 w-full overflow-hidden">
                                    <div
                                        className="object-cover group-hover:scale-110 duration-500"
                                    ></div>
                                </div>
                                <div className="p-5 flex flex-col flex-grow">
                                    <div className="text-lg font-semibold text-slate-100 line-clamp-1 mb-2">
                                    </div>

                                    <div className="flex items-center gap-3 text-sm text-neutral-400 mb-4">
                                        <span></span>
                                        <span className="text-neutral-600"></span>
                                        <span></span>
                                    </div>

                                    <div className="mt-auto flex items-center justify-between pt-4 border-t border-neutral-700/50">
                                        <div>
                                            <div className="text-xs text-neutral-400 uppercase tracking-wider"></div>
                                            <div className="text-xl font-bold text-emerald-400">
                                            </div>
                                        </div>
                                        <div
                                            className="px-4 py-2  text-white text-sm font-medium rounded-lg transition-colors duration-200">
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))
                    }
                </div>
            </div>



        </>
    )
}