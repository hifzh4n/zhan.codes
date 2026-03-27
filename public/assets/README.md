# Carousel Assets Directory

Place your local images for the image carousel here! 

Because this is inside the Next.js `public` directory, anything placed here is automatically served at the root URL.

## How to use your images in the Carousel:

Once you drop an image here (e.g., `project-1.jpg`), you can update the carousel code in `src/app/page.tsx` by replacing the placeholder empty `<div>` with Next's built in `<Image />` component.

Here is an example:
```tsx
import Image from "next/image";

// Add this into your map loops replacing the colored placeholder <div>:
<Image 
  src="/assets/project-1.jpg" 
  alt="Description of image" 
  fill 
  className="object-cover relative z-10" 
/>
```
