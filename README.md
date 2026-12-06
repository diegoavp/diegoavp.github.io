# diegoavp.github.io

[diegovictoria.com](https://diegovictoria.com/)

## Writing a post

Each post is a Markdown file in `content/writing/`. The file name becomes the post's address: `my-first-post.md` is published at `diegovictoria.com/writing/my-first-post/`.

Start the file with this block, then write the post below it:

```yaml
---
title: My First Post
date: 2026-11-30
summary: ""
---
```

- **title**: shown at the top of the post and in the Writing list.
- **date**: the publish date, written `YYYY-MM-DD`. The Writing list shows the newest post first.
- **summary** (optional): one sentence about the post, used in search results and link previews. It isn't shown on the page. Leave it as `""` to skip it.
- **draft** (optional): add `draft: true` to keep a post off the live site. Delete the line, or change it to `draft: false`, to publish.

A post without `draft: true` goes live as soon as it's committed.

## Previewing

Run `hugo server` and open <http://localhost:1313/>. The page refreshes on its own as you edit. Drafts only show when you run `hugo server -D`.
