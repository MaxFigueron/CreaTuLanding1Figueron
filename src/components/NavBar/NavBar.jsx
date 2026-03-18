import CartWidget from "./CartWidget/CartWidget"

const NavBar = () => {
    return (
        <nav>
            <h3>Ecommerce</h3>
            <div>
                <button>Abrigos</button>
                <button>Camisetas</button>
                <button>Pantalones</button>
            </div>
            <CartWidget />
        </nav>
    )
}

export default NavBar