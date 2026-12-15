import { Search } from 'lucide-react'

export function Header() {
	return (
		<header className='p-layout border-b border-border flex items-center justify-between'>
			<SearchField />
			<HeaderLinks/>
			<HeaderProfile/>
		</header>
	)
}
