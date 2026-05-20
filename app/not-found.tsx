import Link from "next/link";




export default function NotFound() {

    return (
        <>
            <div className="flex justify-center items-center h-screen flex-col  gap-2">
                <h2 className="text-xl font-semibold">404 Not Found</h2>
                <p>Could not find the requested Apartment. </p>
                <Link
                    href="/"
                    className="mt-4 bg-[#FF244A] rounded-xl rounded-mdbg-[#FF244A] hover:bg-red-500 px-4 py-2 text-sm text-white transition-colors ">
                    Go Back
                </Link>
            </div>
        </>
    )
}