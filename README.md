# YouTube Thumbnail Preview Tool

A free tool for content creators to preview their YouTube thumbnails and titles across different layouts.

## Getting Started

### 1. Install Dependencies
```bash
npm install
```

### 2. Run Development Server
```bash
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000) in your browser.

### 3. Build for Production
```bash
npm run build
npm start
```

## Features

- 🖼️ **Upload Thumbnails** - Drag and drop or click to upload your video thumbnail
- ✍️ **Edit Title** - Type your video title with real-time preview
- 📊 **View Metadata** - Add channel name, view count, and upload time
- 💻 **Desktop Preview** - See how it looks in YouTube home feed and sidebar
- 📱 **Mobile Preview** - Preview on mobile app layout
- 🌞/🌙 **Dark Mode** - Toggle between light and dark modes

## Tech Stack

- **React 18** - UI framework
- **Next.js 14** - React framework
- **Tailwind CSS** - Styling
- **Lucide React** - Icons

## Project Structure

```
├── app/
│   ├── layout.js          # Root layout with Tailwind styles
│   ├── page.js            # Home page (entry point)
├── components/
│   └── YouTubePreviewer.jsx  # Main component
├── styles/
│   └── globals.css        # Global styles
├── package.json           # Dependencies
├── tailwind.config.js     # Tailwind configuration
├── next.config.js         # Next.js configuration
└── postcss.config.js      # PostCSS configuration
```

## Notes

- YouTube is not affiliated with this tool
- Thumbnails are stored only in your browser session
- No data is sent to external servers
