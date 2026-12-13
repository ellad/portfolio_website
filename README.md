# Portfolio website

A lightweight, accessible portfolio for graduate-school and employment applications. The site is plain HTML, CSS, and JavaScript, so it has no build dependencies.

## Preview locally

From the repository root, run:

```sh
python3 -m http.server 8000 --directory dist
```

Then open `http://localhost:8000`.

## Replace the placeholders

- Edit visible text directly in the HTML files in `dist/`.
- Put photographs and illustrations in `dist/assets/images/`.
- Put video files in `dist/assets/video/`.
- Replace each `.media-placeholder` block with an `<img>` or `<video>` element.
- Update the name, email address, page titles, descriptions, and social-preview metadata.
- Mount the future p5.js sketch inside `#hero-animation`; canvases placed there automatically fill the collapsed introduction background.

The three project pages are in `dist/projects/`.

The starter includes semantic landmarks, keyboard-visible focus states, a skip link, reduced-motion support, responsive layouts, and accessible menu behavior. Add meaningful `alt` text to every final image and captions or transcripts to every final video.
