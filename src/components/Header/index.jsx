import Brand from "../Brand";
import NavBar from "../NavBar";

function Header() {
    return (
        <header className="bg-gray-100">
            <div className="container mx-auto px-4">
                <div className="columns-2 flex justify-between items-center">
                    <div className="basis-1/5"><Brand /></div>
                    <div className="basis-4/5"><NavBar /></div>
                </div>
            </div>
        </header>
    )
}

export default Header