---
title: "Markdown Syntax Guide"
description: "Sample article showcasing basic Markdown syntax, code blocks, tables, and Material 3 Expressive prose styling."
pubDate: 2026-12-31
tags: ["markdown", "guide", "dotnet"]
featured: true
---

This article offers a sample of basic Markdown syntax that you can use in Astro content files, and shows how standard HTML elements are styled with the Material 3 Expressive theme.

## Headings

Use `##` through `####` for section hierarchy inside blog posts (`#` is reserved for the page title).

### Code Blocks

Inline code looks like `Console.WriteLine("Hello")`, and fenced code blocks get dual-theme syntax highlighting automatically:

```csharp
for (int i = 0; i < 5; i++)
{
    Console.WriteLine($"Iteration {i}");
}
```

```html
<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <title>Example HTML5 Document</title>
  </head>
  <body>
    <p>Hello from Astro</p>
  </body>
</html>
```

## Blockquotes

> Don't communicate by sharing memory, share memory by communicating. (Rob Pike)

## Tables

| Name  | Focus  | Format   |
| ----- | ------ | -------- |
| Blog  | Guides | Markdown |
| Pages | Static | Astro    |

## Lists

- Write posts as `.md` files inside `src/content/blog/`
- Add projects as `.md` files inside `src/content/projects/`
- Frontmatter is validated automatically by Astro Content Collections
