# KT website (GitHub Pages build)

This branch holds the **design-review (variant B)** build of the KT website: a static export of the Next.js project
`kt-website` (kept locally at `C:\Users\nguye\Projects\kt-website`, commit noted in the
commit message). Do not edit these files by hand; rebuild instead:

    cd kt-website
    node scripts/build-pages.mjs --review   # → out-review/ (noindex + banner checked)
    node scripts/pages-check.mjs <url>  # crawl, reload, 404, form, screenshots

Variant B, published only with the owner's approval: concept content, built with
`node scripts/build-pages.mjs --review`. Every page is noindex and shows a fixed banner:
"Design review — concept content. Client names, projects and figures are placeholders,
not real KT clients or results." The contact form is not connected and says so.

## Rollback

The previous static site is preserved at tag and branch `backup/static-site-424fed4`
(commit 424fed4). To restore it on main without rewriting history:

    git checkout main
    git revert --no-edit <this-commit>..HEAD   # or: git checkout 424fed4 -- . && git commit
    git push origin main
