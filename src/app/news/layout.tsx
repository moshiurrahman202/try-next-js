import Link from 'next/link';
import React from 'react';

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
    return (
                <div className="pt-4">
                    <h1>this is news page</h1>
                    <nav className="space-x-2">
                        <Link href="/news/sports">Storts</Link>
                        <Link href="/news/technology">Technology</Link>
                        <Link href="/news/politic">Politic</Link>
                    </nav>
                    <div className="flex ">
                        <div className="bg-red-300 min-h-69 flex justify-center items-center min-w-4/5">
                            {children}
                        </div>
                        <div className="bg-blue-400 min-h-69 flex justify-center items-center min-w-1/5">
                            anything
                        </div>
                    </div>
                </div>
    );
};

export default layout;