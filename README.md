# Tech Origins — Knowledge Graph

An interactive, force-directed knowledge graph built with D3.js that visualizes the evolution of technology from its mathematical foundations to modern Artificial Intelligence. 

## Overview

"Tech Origins" is a single-page web application that maps out how fundamental inventions in computer science connect and build upon one another. Users can explore nodes representing key milestones in history (such as Boolean Algebra, the regular Transistor, ARPANET, and Large Language Models) to understand not just *what* they are, but *why* they mattered and *how* they mathematically work.

## Features

- **Interactive Force-directed Graph**: Built with D3.js, featuring physics-based drag-and-drop nodes and smooth zoom/pan controls.
- **Rich Context Panel**: Clicking any node opens a detailed side panel that explains:
  - *The Problem*: What challenges existed before the invention?
  - *How it Worked*: The core mechanism and formulas/math behind it.
  - *Why it Mattered*: The historical impact and legacy.
  - *Key People*: The inventors and scientists involved.
  - *Connections*: Direct jumps to the previous and subsequent milestones.
- **Time-Travel Filter**: A slider at the bottom allows users to hide/show nodes based on the year of invention (1800 - 2024), simulating the timeline of technological progress.
- **Search & Highlighting**: Instantly filter nodes by name, category, or year using the global search bar.
- **Color-coded Domains**: Visual categorization into Mathematics (Green), Computing (Amber), Networking (Blue), Software (Pink), and AI (Purple).

## Technology Stack

- **HTML5 & CSS3**: Custom vanilla CSS with a sleek, dark-mode styling and glassmorphic UI elements.
- **JavaScript (ES6)**: Vanilla JS handles the logic, filtering, state management, and UI toggles.
- **D3.js (v7)**: Powers the canvas, SVG rendering, physics force simulation, tooltip positioning, and linking logic.
- **Google Fonts**: Uses `IBM Plex Mono` for technical data, and `Space Grotesk` for clean, modern interface reading.

## How to Run

Since this is a client-side application with no build steps or backend requirements:
1. Clone or download this repository.
2. Open `knowledge-graph.html` directly in any modern web browser (Chrome, Firefox, Safari, Edge).

## Data Architecture

The state of the application is driven by two main JavaScript arrays embedded within the file:
- `NODES`: Contains objects detailing each invention, including its text content, math concepts, and associated years.
- `LINKS`: Defines the relationships (edges) between the nodes and dictates the "strength" of the physics-based pull between related concepts.
