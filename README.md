# Your Brain vs Reality

An interactive web application that tests human perception through a series of 9 classic optical illusions and cognitive experiments. Discover how easily your brain can be fooled by size, color, motion, shape, and perspective.

## Features

- **9 Interactive Experiments**: Test your perception against classic illusions like Müller-Lyer, Ponzo, Ebbinghaus, and more.
- **Educational Insights**: Learn the science and cognitive biases behind why your brain is tricked after each experiment.
- **Dynamic Scoring**: Get a personalized "Perception Score" and title based on your accuracy.
- **Radar Chart Analysis**: Visualize your accuracy profile across different categories (size, color, motion, shape, perspective) using D3.js.
- **Fully Responsive**: Designed to work seamlessly on desktop and mobile devices.
- **Shareable Results**: Share your perception score with friends.

## Tech Stack

- **Framework**: React 18
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion (`motion/react`)
- **Data Visualization**: D3.js
- **Icons**: Lucide React

## Getting Started

### Prerequisites

- Node.js (v18 or higher recommended)
- npm or yarn

### Installation

1. Clone the repository:
   ```bash
   git clone <repository-url>
   ```

2. Navigate to the project directory:
   ```bash
   cd your-brain-vs-reality
   ```

3. Install dependencies:
   ```bash
   npm install
   ```

### Development

Start the development server:

```bash
npm run dev
```

The application will be available at `http://localhost:3000`.

### Building for Production

To build the application for production:

```bash
npm run build
```

The compiled assets will be available in the `dist` directory.

## The Experiments

1. **Control Experiment**: A baseline test to measure your raw screen perception.
2. **Müller-Lyer Illusion**: Tests how arrows at the ends of lines affect perceived length.
3. **Ponzo Illusion**: Demonstrates how linear perspective tricks depth perception.
4. **Ebbinghaus Illusion**: Shows how surrounding context alters perceived size.
5. **Color Contrast Illusion**: Reveals how background gradients affect perceived color.
6. **Stepping Feet Illusion**: Tests motion perception and contrast.
7. **Kanizsa Triangle Illusion**: Demonstrates reification and edge completion.
8. **Hermann Grid Illusion**: Shows lateral inhibition in the retina.
9. **Zöllner Illusion**: Tests how intersecting lines distort perceived parallel lines.

## License

MIT
