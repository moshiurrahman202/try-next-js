import Link from "next/link";


const NavBar = () => {
    return (
        <header>
            <nav>
                {/* logo */}
                <div>
                   <Link href="/">Home</Link>
                   <Link href="/about">About</Link>
                   <Link href="/services">Services</Link>
                   <Link href="/contact">Contact</Link>
                </div>
                {/* dektop  menu */}
                {/* mood switcher and lkogin button */}
            </nav>
        </header>
    );
};

export default NavBar;