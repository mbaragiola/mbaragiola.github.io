# mbaragiola.org

Personal site for Mariano Baragiola.

- Static site source: `site/`
- GitHub Pages workflow: `.github/workflows/pages.yml`
- OpenTUI terminal companion: `tui/`

The web interface uses a restrained terminal-inspired dark theme. The terminal companion uses the real OpenTUI packages; the two surfaces share the same content and visual language.

## Local static preview

```bash
python3 -m http.server 4173 --directory site
```

Then open <http://localhost:4173>.

## OpenTUI companion

Requires Bun and OpenTUI's native prerequisites:

```bash
cd tui
bun install
bun run start
```

## GitHub Pages

The workflow deploys `site/` from `master` using GitHub Pages. If `baragiola.com.ar` is connected later, configure the custom domain in repository Settings → Pages and add the provider's DNS records before adding a `CNAME` file.
