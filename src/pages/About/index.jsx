import {lazy, Suspense, useState } from "react";
import Counter from "../../components/Counter";
import Header from "../../components/Header";
import Search from "../../components/Search";
// import CallData from "../../components/CallData";

const CallData = lazy(()=> import("../../components/CallData"));
function About() {
    const [load, setLoad] = useState(false);
    return (
        <>
        <Header />
        <h1>About page</h1>
            <div className="container mx-auto px-4">
                <div className="d-flex flex-wrap">
                    <div className="basis-1/4 px-2 mb-4">
                        <Counter />
                    </div>
                    <div className="basis-1/2 md:basis-1/3 lg:basis-1/3 xl:basis-1/4 px-2 mb-4">
                        <Search />
                    </div>
                    <div className="basis-1/2 md:basis-1/3 lg:basis-1/3 xl:basis-1/4 px-2 mb-4">
                        <button className="bg-blue-500 text-white px-4 py-2 rounded mb-4 cursor-pointer" onClick={()=> setLoad(true)}>Load users</button>
                        {load? <Suspense fallback={<h3>Loading api data...</h3>}><CallData /></Suspense>: null}
                       
                    </div>
                </div>
            </div>
        </>
    )
}
export default About;