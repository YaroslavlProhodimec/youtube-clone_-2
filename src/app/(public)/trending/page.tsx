import type { Metadata } from 'next'
import { PAGE } from '@/config/public-page.config'

 const metadata: Metadata = {
	title: 'Trending',
	description: 'Best videos in trends.',
	alternates:{
		canonical:PAGE.TRENDING
	},
	openGraph:{
		type:'website',
		url:PAGE.TRENDING,
		title:'Trending',
	}
	}
export default function TrendingPage() {
	return <div>Trending</div>
}
