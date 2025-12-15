# YouTube Shorts Disabler

A simple, lightweight Chrome extension that removes YouTube Shorts from your browsing experience. It hides Shorts shelves from the Home feed, subscriptions, and search results, removes the Shorts button from the sidebar, and redirects any direct Shorts URLs to the standard video player.

## Features

- **Hide Shorts Shelves**: Removes the "Shorts" rows from the Home feed and Subscription feed.
- **Hide Sidebar Link**: Removes the "Shorts" button from the main navigation sidebar.
- **Auto-Redirect**: Automatically redirects `youtube.com/shorts/{video_id}` links to `youtube.com/watch?v={video_id}`, allowing you to watch the content in the normal player with full controls.
- **Lightweight**: Uses pure CSS and a minimal content script. No external dependencies or tracking.

## Installation

Since this extension is not yet in the Chrome Web Store, you can install it manually:

1.  Clone or download this repository.
    ```bash
    git clone https://github.com/YOUR_USERNAME/youtube-shorts-disable.git
    ```
2.  Open Google Chrome and navigate to `chrome://extensions/`.
3.  Enable **Developer mode** in the top right corner.
4.  Click **Load unpacked**.
5.  Select the folder where you cloned/downloaded this repository (the folder containing `manifest.json`).

## Usage

Once installed, the extension works automatically.
- Open YouTube and browse naturally; Shorts shelves should be gone.
- Click on a Shorts link provided by a friend, and it will open as a normal video.

## License

MIT License.
