---
title: "Writing posts and projects in Markdown"
description: "Quick reference for adding new Markdown blog posts and project showcase cards to this Astro site."
pubDate: 2026-12-30
tags: ["astro", "notes"]
featured: false
---

All blog posts and project cards on this site are plain Markdown files managed by Astro Content Collections.

## Adding a new blog post

Create a new `.md` file in `src/content/blog/`, for example `src/content/blog/my-post.md`:

```markdown
---
title: "My Post Title"
description: "A short one-line summary for cards and SEO."
pubDate: 2026-12-31
tags: ["dotnet", "web"]
featured: false
---

Write your post here in standard Markdown.
```

## Adding a project to the home page brief

Create a `.md` file in `src/content/projects/` with `featured: true` to have it appear in the Projects section on the home page as well as on `/projects`.
