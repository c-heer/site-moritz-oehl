// Markdown files are imported as their text (loader in angular.json)
declare module '*.md' {
  const text: string;
  export default text;
}

// Iconoir's SVG files are imported as their text too (src/app/icons.ts)
declare module '*.svg' {
  const svg: string;
  export default svg;
}
