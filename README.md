# Transition Simulator: Choose Your Own Adventure

A web-based interactive story platform exploring different climate transition frameworks through a choose-your-own-adventure format.

## Project Structure

- `index.html` - Main HTML file
- `styles.css` - Styling and visual design
- `game.js` - Game logic and navigation
- `story-data.js` - All story nodes, vignettes, and choices

## How to Use

1. Open `index.html` in a web browser (double-click the file or use a local server)
2. Read the initial context
3. Make choices to navigate through different transition paths
4. Explore all four frameworks: Degrowth, Eco-modernism, Indigenous Sovereignty, and Ecosocialism

## How to Edit Story Content

All story content is stored in `story-data.js`. Each node has:
- `id` - Unique identifier for the node
- `vignette` - The story text (200-300 words)
- `choices` - Array of choices, each with:
  - `label` - The choice title
  - `description` - Brief description of what this choice means
  - `nextNode` - The ID of the next node to navigate to

### To Add Your Vignettes:

1. Open `story-data.js`
2. Find the node you want to edit (e.g., `node1A` for the first Degrowth vignette)
3. Replace the placeholder text in the `vignette` field with your 200-300 word story
4. Update the `description` fields in the choices to reflect what each option means

### Story Structure:

- **Start**: Initial context
- **Prompt1**: Choose your framework (4 options)
- **Layer 1**: First vignette for each framework (node1A, node1B, node1C, node1D)
- **Layer 2**: Second vignette branches (node2A1, node2A2, etc.)
- **Layer 3**: Ending vignettes (node3A1, node3A2, etc.)

Each path has 4 possible endings (16 total endings across all frameworks).

## Customization

### Adding Illustrations

To add images to vignettes, modify the `displayNode` function in `game.js` and add `<img>` tags in the HTML generation.

### Changing Styles

Edit `styles.css` to customize colors, fonts, spacing, and overall appearance.

### Adding More Nodes

1. Add a new node object to `storyData` in `story-data.js`
2. Reference it in a choice's `nextNode` field
3. The game will automatically handle navigation

## Publishing

To publish online:
- Use GitHub Pages (free)
- Use Netlify (free tier available)
- Use Vercel (free tier available)
- Or any static hosting service

Simply upload all files to the hosting service.

## Notes

- All placeholder vignettes are marked with `[PLACEHOLDER]` tags
- The structure supports easy expansion - you can add more layers or branches
- The interface is responsive and works on mobile devices

