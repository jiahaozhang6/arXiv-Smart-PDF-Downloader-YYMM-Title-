# arXiv Smart PDF Downloader (YYMM + Title) - Enhanced

A smart arXiv PDF downloader userscript with intelligent positioning and auto-hide button functionality.

## Features

### 🚀 Smart Download
- **Intelligent Filenames**: Automatically extracts year-month (YYMM) from arXiv ID and paper title
- **Windows Compatible**: Automatically cleans illegal characters from filenames
- **Cross-page Support**: Works on both `/abs/` and `/pdf/` pages

### 🎯 Smart Interface
- **Right-side Floating**: Button fixed at the right-middle position of the page
- **Auto-hide**: Automatically hides when mouse leaves, shows when mouse approaches right edge
- **Smooth Animations**: Fluid show/hide transition effects
- **Keyboard Shortcut**: Supports `Alt + D` to quickly show download button

### 🔧 Technical Features
- **Tampermonkey Compatible**: Standard userscript format
- **Secure Download**: Uses GM_download API for secure downloads
- **Error Handling**: Comprehensive error handling and fallback solutions

## Installation

### Prerequisites
- Install [Tampermonkey](https://www.tampermonkey.net/) browser extension

### Installation Steps
1. Click [here](https://github.com/jiahaozhang6/arXiv-Smart-PDF-Downloader-YYMM-Title-/raw/main/arXiv%20Smart%20PDF%20Downloader%20(YYMM%20%2B%20Title)%20-%20Enhanced-1.1.user.js) to install the script
2. Tampermonkey will show the installation interface
3. Click "Install" to add the script to your browser

### Manual Installation
1. Copy the script content from the `.user.js` file
2. Open Tampermonkey dashboard
3. Click "Create a new script"
4. Paste the content and save

## Usage

### Basic Usage
1. Navigate to any arXiv paper page (e.g., `https://arxiv.org/abs/2301.12345`)
2. Move your mouse to the right edge of the screen
3. The download button will appear
4. Click the button to download the PDF with smart filename

### Keyboard Shortcut
- Press `Alt + D` to quickly show/hide the download button

### Supported URLs
- `https://arxiv.org/abs/*` - Abstract pages
- `https://arxiv.org/pdf/*` - PDF pages

## Filename Format

The downloaded PDF will be named using the format:
```
YYMM - Paper Title.pdf
```

**Example**: `2301 - Attention Is All You Need.pdf`

## Technical Details

### Script Metadata
- **Name**: arXiv Smart PDF Downloader (YYMM + Title) - Enhanced
- **Version**: 1.1
- **Author**: jiahaozhang6
- **License**: Open Source

### Browser Compatibility
- Chrome (with Tampermonkey)
- Firefox (with Tampermonkey)
- Edge (with Tampermonkey)
- Other Chromium-based browsers

## Development

### File Structure
```
arXiv-Smart-PDF-Downloader-YYMM-Title-/
├── arXiv Smart PDF Downloader (YYMM + Title) - Enhanced-1.1.user.js
└── README.md
```

### Contributing
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

This project is open source and available under the MIT License.

## Support

If you encounter any issues or have suggestions:
1. Check the [Issues](../../issues) page
2. Create a new issue with detailed description
3. Provide browser version and error messages if applicable

## Changelog

### v1.1 (Current)
- Added auto-hide functionality
- Improved button positioning
- Added keyboard shortcut support
- Enhanced error handling
- Better filename cleaning

### v1.0
- Initial release
- Basic download functionality
- Simple filename generation