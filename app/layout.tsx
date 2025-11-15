'use client';
import './styles/globals.scss';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import Button from '@mui/material/Button';


export default function RootLayout({
	children,
}: {
	children: React.ReactNode;
}) {
	const pathname = usePathname();

	const navLinks = [
		{ href: '/articles', label: 'Articles' },
		{ href: '/articles/favorite', label: 'Favorite' },
		{ href: '/articles/create', label: 'Create' },
		{ href: '/profile/settings', label: 'Settings' },
		{ href: '/profile/security', label: 'Security' },
	];

	return (
		<html lang="en">
			<body>
				<nav className='navbar'>
					    <div>
      <h1>Articles</h1>
      <Button variant="contained" color="primary">
        MUI Button
      </Button>
    </div>
					{navLinks.map((link) => {
						const isActive = pathname === link.href;

						return (
							<Link
								key={link.href}
								href={link.href}
								className={`transition ${
									isActive
										? 'text-green-400 underline font-semibold'
										: 'text-gray-300 hover:text-white'
								}`}
							>
								{link.label}
							</Link>
						);
					})}
				</nav>

				<main>{children}</main>
			</body>
		</html>
	);
}
