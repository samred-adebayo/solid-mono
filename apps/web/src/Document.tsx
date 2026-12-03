import type { ParentProps } from "solid-js";
import { HydrationScript } from "@solidjs/web";

// Replaces index.html. Renders on the server only; ships no client JS.
export default function Document(props: ParentProps) {
  return (
    <html lang="en">
      <head>
        <meta charset="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="icon" href="/favicon.ico" />
        <link
          rel="preload"
          href="/fonts/OpenMono-Regular.woff2"
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
        <link
          rel="preload"
          href="/fonts/OpenMonoKinky-Bold.woff2"
          as="font"
          type="font/woff2"
          crossorigin="anonymous"
        />
        <title>Solid App</title>
        <HydrationScript />
      </head>
      <body class="text-center font-sans">{props.children}</body>
    </html>
  );
}
