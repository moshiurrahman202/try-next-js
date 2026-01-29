"use client";
import Link from "next/link";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "../ui/navigation-menu"
import { Switch } from "../ui/switch";
import { Button } from "../ui/button";
import { usePathname } from "next/navigation";
// import { RxHamburgerMenu } from "react-icons/rx";
// import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "../ui/menubar";


const NavBar = () => {
    const pathname = usePathname()
    return (
        <header className="py-4 shadow-md">
            <nav className="max-w-7xl mx-auto flex justify-between items-center">
                {/* logo */}
                <div>
                    <Link className="font-extrabold text-black" href="/">N<samp className="text-emerald-800">EXT </samp >N<samp className="text-emerald-800">EWS</samp></Link>
                </div>
                {/* dektop  menu */}
                <div className="flex">
                    {/* <Menubar>
                        <MenubarMenu>
                            <MenubarTrigger>File</MenubarTrigger>
                            <MenubarContent>
                                <MenubarGroup>
                                    <MenubarItem>
                                        New Tab <MenubarShortcut>⌘T</MenubarShortcut>
                                    </MenubarItem>
                                    <MenubarItem>New Window</MenubarItem>
                                </MenubarGroup>
                                <MenubarSeparator />
                                <MenubarGroup>
                                    <MenubarItem>Share</MenubarItem>
                                    <MenubarItem>Print</MenubarItem>
                                </MenubarGroup>
                            </MenubarContent>
                        </MenubarMenu>
                    </Menubar> className="hidden lg:flex" */}
                    <NavigationMenu >
                        <NavigationMenuList>
                            <NavigationMenuItem className="">
                                <NavigationMenuLink asChild><Link href="/news" className={`${pathname === "/news" ? "text-emerald-800":"hover:text-emerald-800"}`}>News</Link></NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                    {/* className="hidden lg:flex" */}
                    <NavigationMenu >
                        <NavigationMenuList>
                            <NavigationMenuItem className="flex">
                                {/* <NavigationMenuLink href="">Link</NavigationMenuLink> */}
                                <NavigationMenuTrigger className="text-sm">Item One</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                </NavigationMenuContent>
                                <NavigationMenuLink asChild><Link href="/about" className={`${pathname === "/about" ? "text-emerald-800":"hover:text-emerald-800"}`}>About</Link></NavigationMenuLink>
                                <NavigationMenuLink asChild><Link href="/contact" className={`${pathname === "/contact" ? "text-emerald-800":"hover:text-emerald-800"}`}>Contact</Link></NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                {/* mode switcher and lkogin button hidden mg: */}
                <div className="flex items-center space-x-4 ">
                    <div className="flex items-center">
                        <span className="mr-2">Dark Mode</span>
                        <Switch />
                    </div>
                    <Button variant="default" size="sm">Login</Button>
                </div>
                        {/* mobile hamber menu */}
                {/* <div className="lg:hidden">
                    <Button variant="default" size="sm"><RxHamburgerMenu />
</Button>
                </div> */}
                {/* https://www.youtube.com/watch?v=PyOFeo6v-Iw */}
            </nav>
        </header>
    );
};

export default NavBar;