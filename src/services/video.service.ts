import axios from 'axios'

class VideoService {
	getExploreVideos(){
		return axios.get('/videos/explore');
	}
}
export const videoService = new VideoService();



