# Tasty Burger Website

A responsive burger restaurant website built with React and Bootstrap. This project recreates a modern burger restaurant landing page with smooth animations and mobile-first design.

## Features

- **Responsive Design**: Works perfectly on desktop, tablet, and mobile devices
- **React Components**: Built with React using CDN (no build process required)
- **Bootstrap 5**: Modern CSS framework for responsive layout
- **Smooth Animations**: CSS animations for floating burger, heartbeat effects, and more
- **Font Awesome Icons**: Beautiful icons for navigation and visual elements
- **Modern Gradient Background**: Eye-catching red gradient background
- **Interactive Navigation**: Hover effects and active states

## Technologies Used

- React 18 (via CDN)
- Bootstrap 5
- Font Awesome 6
- CSS3 with animations
- HTML5

## Project Structure

```
tasty-burger-website/
├── index.html          # Main HTML file
├── app.js             # React components and functionality
├── style.css          # Custom CSS styles and animations
├── package.json       # Project configuration
├── README.md          # This file
└── assets/           # Image assets folder
    └── burger.jpg    # Burger image (placeholder)
```

## Setup Instructions

### Method 1: Using Node.js and npm (Recommended)

1. **Clone or download the project files**
   ```bash
   # If you have the files in a folder, navigate to it
   cd tasty-burger-website
   ```

2. **Install Node.js** (if not already installed)
   - Download from [nodejs.org](https://nodejs.org/)
   - Install the LTS version

3. **Install dependencies**
   ```bash
   npm install
   ```

4. **Start the development server**
   ```bash
   npm start
   ```

   This will automatically open your browser at `http://localhost:3000`

### Method 2: Using Live Server (Alternative)

1. **Install Live Server globally**
   ```bash
   npm install -g live-server
   ```

2. **Navigate to project folder and start server**
   ```bash
   cd tasty-burger-website
   live-server --port=3000
   ```

### Method 3: Simple HTTP Server

1. **Using Python (if installed)**
   ```bash
   # For Python 3
   python -m http.server 3000

   # For Python 2
   python -S SimpleHTTPServer 3000
   ```

2. **Using Node.js http-server**
   ```bash
   npx http-server . -p 3000 -o
   ```

### Method 4: Direct File Opening (Basic)

Simply open the `index.html` file in your web browser. However, this method may have limitations with some features due to CORS restrictions.

## Adding Assets

1. **Create an assets folder**
   ```bash
   mkdir assets
   ```

2. **Add a burger image**
   - Add a high-quality burger image named `burger.jpg` to the `assets/` folder
   - Recommended size: 800x600px or larger
   - The image should show a delicious burger similar to the original design

## Customization

### Colors
Edit the CSS custom properties in `style.css`:
```css
:root {
    --primary-red: #b22222;      /* Main red color */
    --secondary-red: #8b0000;    /* Darker red for gradient */
    --accent-yellow: #ffd700;    /* Yellow accent color */
    --text-white: #ffffff;       /* White text */
    --text-dark: #333333;        /* Dark text */
}
```

### Content
Edit the text content in `app.js` within the React components:
- Hero title and subtitle
- Description text
- Navigation menu items
- Price information

### Styling
Modify `style.css` to change:
- Animations and transitions
- Layout and spacing
- Typography
- Responsive breakpoints

## Browser Support

- Chrome (recommended)
- Firefox
- Safari
- Edge
- Mobile browsers

## Troubleshooting

### Common Issues

1. **Blank page or errors in console**
   - Make sure you're serving the files through a server (not opening directly)
   - Check browser console for any JavaScript errors

2. **Images not loading**
   - Ensure the `assets/burger.jpg` file exists
   - Check the file path in the HTML

3. **Styles not applying**
   - Verify `style.css` is in the same folder as `index.html`
   - Clear browser cache and refresh

4. **React not working**
   - Ensure you have internet connection (React loaded via CDN)
   - Check browser console for any script loading errors

### Development Tips

- Use browser developer tools to inspect and debug
- Test on different screen sizes using device simulation
- Check console for any errors or warnings

## License

MIT License - feel free to use this project for learning or commercial purposes.

## Contributing

Feel free to fork this project and submit pull requests for improvements!
