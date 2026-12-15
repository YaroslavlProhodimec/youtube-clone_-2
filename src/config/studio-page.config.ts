class StudioPage {
	HOME = '/studio';

	EDIT_VIDEO(path: string) {
		return `edit/v/${path}`
	}

	EDIT_CHANNEL(path: string) {
		return `edit/c/${path}`
	}
}

export const PAGE = new StudioPage()
