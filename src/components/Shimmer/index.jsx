function Shimmer() {
    return (
        <div className="basis-1/2 md:basis-1/3 lg:basis-1/3 xl:basis-1/4 px-2 mb-4">
            <div className="rounded-lg overflow-hidden border border-gray-200 p-4">
                <div className="w-full h-40 lg:h-56 object-cover bg-gray-200">
                </div>
                <div className="bg-gray-200 h-6 w-3/4 mt-2"></div>
                <div className="bg-gray-200 h-4 w-3/4 mt-2"></div>
                <div className="bg-gray-200 h-4 w-1/2 mt-2"></div>
                <div className="bg-gray-200 h-4 w-1/4 mt-2"></div>
            </div>
        </div>
    );
}

export default Shimmer;