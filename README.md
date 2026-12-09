# moritzoehl.de

Website of Moritz Oehl, copywriter and translator from Herrenberg: Angular, prerendered into plain static HTML.

## Develop

```sh
npm start   # image, packages and the dev server in the container, follows its log (Ctrl+C leaves it running)
npm stop    # stops it
npm test    # unit tests
```

Then open http://localhost:4302. Changes show up on save.

## Build

```sh
docker compose run --rm --no-deps node npm run build
```

Prerenders every page into `application/dist/browser/`, as it will be uploaded.

## Deploy

Not yet: `.github/main.yml`, moved to `.github/workflows/`, calls lib-site-chaos/.github/workflows/site.yml once its deploy job is switched on.
