<<<<<<< HEAD
# Rishil Patel | MERN Portfolio

A dark, responsive developer portfolio for Rishil Patel, built with React and Vite. The site presents a MERN-focused introduction, skills, services, featured work, detailed case studies, contact information, and social links.

## Features

- Responsive desktop and mobile layouts
- Portfolio sections for home, about, skills, services, projects, and contact
- Interactive case-study pages with previous/next navigation
- Fin-AI financial analytics case study with image gallery and lightbox
- Pulse Analytics case study marked as under development
- Like buttons with per-case-study state saved in `localStorage`
- Downloadable resume from the public assets folder
- Horizontal demo gallery with themed custom scrollbar
- Scroll reveal animations and smooth navigation
- GitHub, LinkedIn, and Instagram footer links

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- PostCSS and Autoprefixer
- Oxlint
- JavaScript (ES modules)

## Project Structure

```text
public/
	Rishil_Patel_Resume.pdf
src/
	App.jsx                    Main portfolio layout and navigation
	App.css                    Application styles
	index.css                  Tailwind base and shared styles
	main.jsx                   React entry point
	components/
		CaseStudyPage.jsx        Detailed case-study view
	data/
		caseStudiesData.js       Case-study content and image references
	assets/images/             Project screenshots and cover images
```

## Getting Started

### Requirements

- Node.js 18 or newer
- npm

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will print the local URL, usually `http://localhost:5173`.

## Available Scripts

| Command           | Description                                       |
| ----------------- | ------------------------------------------------- |
| `npm run dev`     | Start the Vite development server with hot reload |
| `npm run build`   | Create a production build in `dist/`              |
| `npm run preview` | Preview the production build locally              |
| `npm run lint`    | Run Oxlint                                        |

## Updating Portfolio Content

Project case-study content is stored in `src/data/caseStudiesData.js`. Add or update an entry there and reference imported images from `src/assets/images/`.

To show an unavailable project as under development, set:

```js
underDevelopment: true;
```

The case-study page will display the under-development state instead of fabricated project details or live-project actions.

## Build and Validate

Before publishing changes, run:

```bash
npm run lint
npm run build
```

The generated production files are written to `dist/`.

## Contact

- Email: [rishilpatel2864@gmail.com](mailto:rishilpatel2864@gmail.com)
- Location: Gujarat, India
- GitHub: [Rishil-patel](https://github.com/Rishil-patel)
- Instagram: [@\_.rishil](https://www.instagram.com/_.rishil/)
=======
# Rishil_Protfolio
>>>>>>> 882f942590d648258843ceff73a12ba8e54e938a
