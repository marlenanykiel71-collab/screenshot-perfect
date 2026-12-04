<!-- LOVABLE:BEGIN -->

> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.

<!-- LOVABLE:END -->

## Application rules

- Keep catalog prices, asset references and purchase destinations in a browser-safe catalog module so all offer surfaces share the same values.
- The home route is the single sales page; purchase links go to the external store rather than a local checkout.
- Define the visual system in the global stylesheet and use shared button variants for purchase controls to keep presentation consistent.
- Run AI offer matching in a server function through Lovable AI Gateway; never persist visitor descriptions, and resolve model selections against the shared catalog before showing prices or purchase URLs.
- Static Web Export: `npm run build:static` (scripts/static-export.mjs) prerenders `/`, strips the React runtime and writes ./static-out with relative `./assets/` paths; the GitHub workflow force-pushes only that folder to gh-pages so the branch is FTP-ready and source-free.
- Static export images live as optimized webp copies in static-export/images because CDN assets are not reachable from CI; refresh them whenever a src/assets pointer changes.
- The AI matcher (`data-static-remove`) is omitted from the static export because it needs a server; static-only behaviour goes in static-export/static.js via data attributes.
