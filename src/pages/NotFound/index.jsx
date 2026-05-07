function NotFound() {
    return (
        <>
            <div className="container mx-auto px-5 text-center py-5">
                <h1 className="text-2xl font-bold">Page Not found</h1>
                <p className="text-lg mb-4">404 Error</p>
                <button className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer" onClick={() => window.history.back()}>Go back</button>
            </div>
        </>
    )
}
export default NotFound;