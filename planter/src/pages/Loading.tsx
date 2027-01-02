import "@/styles/loading.css";
export default function Loading() {
  return (
    <main className="loading-screen">
        <div className="loading">
            <img src="/logo.gif"></img>
            <p>Ładowanie...</p>
        </div>
    </main>
  )
}