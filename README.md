# Netflix-Style Preloader Animation

A beautiful, animated preloader inspired by Netflix's loading animation. Features gradient color strips flowing down and colorful beams moving across the screen, creating a dynamic and engaging loading experience.

## Features

- **Gradient Strips**: 20 dynamically generated gradient strips with random colors flowing from top to bottom
- **Color Beams**: 28 animated beams moving left and right with vibrant colors
- **Smooth Animations**: Scale-up and fade-out effects for a polished look
- **Random Color Generation**: Each animation uses randomly selected colors from a vibrant palette
- **Responsive Design**: Works on all screen sizes
- **Pure CSS & JavaScript**: No external dependencies required

## Files

- `preloader.html` - Main HTML structure
- `preloader.css` - Styles and animations
- `preloader.js` - JavaScript for generating dynamic strips and beams

## Usage

1. Simply open `preloader.html` in a web browser
2. The animation will automatically start when the page loads
3. The preloader completes its animation cycle and fades away

## Customization

### Colors

Edit the `beamColors` array in `preloader.js` to change the color palette:

```javascript
const beamColors = [
  "#ff1500", "#ffff00", "#ff00ff", "#00ff9f",
  // Add your custom colors here
];
```

### Animation Duration

Modify the `--animation-time` CSS variable in `preloader.css`:

```css
:root {
  --animation-time: 3.5s; /* Change this value */
}
```

### Number of Strips

Adjust the `numStrips` variable in `preloader.js`:

```javascript
const numStrips = 20; // Change this number
```

### Number of Beams

Modify the `numBeams` variable in the `generateBeamData()` function:

```javascript
const numBeams = 28; // Change this number
```

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## License

This project is open source and available for personal and commercial use.

