# Personal Website with Photo Carousel

This is a personal website built with HTML, CSS, and JavaScript featuring a "Who I Am" photo carousel section.

## Features

- **Responsive Design**: Works on desktop, tablet, and mobile devices
- **Photo Carousel**: Interactive carousel with navigation controls and indicators
- **Smooth Animations**: CSS transitions and JavaScript animations
- **Auto-play**: Carousel automatically advances every 5 seconds
- **Modern UI**: Beautiful gradient backgrounds and modern styling

## How to Add Your Photos

### Step 1: Prepare Your Photos
1. Resize your photos to approximately 800x500 pixels for best results
2. Save them as JPG or PNG files
3. Name them descriptively (e.g., `photo1.jpg`, `photo2.jpg`, etc.)

### Step 2: Upload Photos to GitHub
1. Navigate to the `photos` folder in your repository
2. Click "Add file" → "Upload files"
3. Drag and drop your photos or click "choose your files"
4. Commit the changes with a message like "Add personal photos"

### Step 3: Update Photo Information
Edit the `script.js` file and update the `photos` array in the `init()` method:

```javascript
this.photos = [
    {
        src: 'photos/your-photo1.jpg',
        caption: 'Your caption for photo 1'
    },
    {
        src: 'photos/your-photo2.jpg',
        caption: 'Your caption for photo 2'
    },
    // Add more photos as needed
];
```

### Step 4: Customize the Website
1. **Update the title**: Change "Your Name" in `index.html` to your actual name
2. **Update navigation**: Modify the navigation menu items as needed
3. **Update content**: Add your personal information in the About and Contact sections
4. **Update colors**: Modify the CSS color scheme in `styles.css` if desired

## File Structure

```
├── index.html          # Main HTML file
├── styles.css          # CSS styles
├── script.js           # JavaScript functionality
├── photos/             # Folder for your photos
│   ├── photo1.jpg
│   ├── photo2.jpg
│   └── ...
└── README.md           # This file
```

## GitHub Pages Setup

1. Go to your repository settings on GitHub
2. Scroll down to "Pages" section
3. Under "Source", select "Deploy from a branch"
4. Choose "main" branch and "/ (root)" folder
5. Click "Save"
6. Your site will be available at `https://iamnotacoder13.github.io`

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge

## Tips for Best Results

- Use high-quality photos with good lighting
- Keep file sizes reasonable (under 1MB per photo)
- Write engaging captions that tell your story
- Test the carousel on different devices
- Consider the order of your photos to tell a cohesive story

## Troubleshooting

- **Photos not showing**: Check that file paths in `script.js` match your uploaded files
- **Carousel not working**: Ensure JavaScript is enabled in your browser
- **Layout issues**: Check that all CSS and JS files are properly linked in `index.html`

Enjoy your new personal website! 🎉
