import "./globals.css";
import Header from "@/widgets/header/Header";
import Sidebar from "@/widgets/sidebar/Sidebar";


export default function ApartmentLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="bg-neutral-900 min-h-screen">
      <html>
        <body>
          <Header />
          <Sidebar />
          <main className="ml-64 mt-16 p-8 overflow-y-auto text-slate-100">
            {children}
          </main>
        </body>
      </html>
    </div>
  )
}