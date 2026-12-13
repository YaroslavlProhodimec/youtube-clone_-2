'use client'

import { useQuery } from '@tanstack/react-query';




import { VideoItem } from '@/ui/video-item/VideoItem';



import { videoService } from '@/services/video.service';
import type { IVideo } from '@/types/video.types'

export default function Home() {
	const { data, isLoading } = useQuery({
		queryKey: ['explore'],
		queryFn: () => videoService.getExploreVideos()
	})

	return (
		<div>
			{isLoading
				? 'Loading...'
				: data?.data.lenght &&
					data.data.map((video: IVideo) => (
						<VideoItem
							key={video.id}
							video={video}
						/>
					))}
		</div>
	)
}
