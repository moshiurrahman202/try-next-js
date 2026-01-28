import Link from "next/link";
// import { Menubar, MenubarContent, MenubarGroup, MenubarItem, MenubarMenu, MenubarSeparator, MenubarShortcut, MenubarTrigger } from "../ui/menubar";
import {
    NavigationMenu,
    NavigationMenuContent,
    NavigationMenuItem,
    NavigationMenuLink,
    NavigationMenuList,
    NavigationMenuTrigger,
} from "../ui/navigation-menu"


const NavBar = () => {
    return (
        <header className="py-4">
            <nav className="max-w-7xl mx-auto flex justify-between">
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
                    </Menubar> */}
                    <NavigationMenu className="">
                        <NavigationMenuList>
                            <NavigationMenuItem className="flex">
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                    <NavigationMenu className="">
                        <NavigationMenuList>
                            <NavigationMenuItem className="flex">
                                <NavigationMenuTrigger>Item One</NavigationMenuTrigger>
                                <NavigationMenuContent>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                    <NavigationMenuLink>Link</NavigationMenuLink>
                                </NavigationMenuContent>
                            </NavigationMenuItem>
                        </NavigationMenuList>
                    </NavigationMenu>
                </div>
                {/* mood switcher and lkogin button */}
                {/* https://www.youtube.com/watch?v=PyOFeo6v-Iw */}
            </nav>
        </header>
    );
};

export default NavBar;