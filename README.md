<p align="center">
  <a href="https://docs.squarecloud.app/en/api-reference/introduction"><img alt="TypeScript types for the Square Cloud API" src="https://cdn.squarecloud.app/png/github/cover/api-types.png" width="100%"></a>
</p>

<h1 align="center">TypeScript types for the Square Cloud API</h1>

<p align="center"><code>@squarecloud/api-types</code> has the official type definitions of the <a href="https://squarecloud.app/en">Square Cloud</a> REST API: requests, responses and error codes.</p>

> [!TIP]
> [`@squarecloud/api`](https://github.com/squarecloudofc/sdk-api-js), the JavaScript and TypeScript SDK, ships its own types and is the recommended way to use the Square Cloud API from JavaScript and TypeScript. Use this package when you call the REST API directly, without the SDK.

<div align="center">
  <a href="https://www.npmjs.com/package/@squarecloud/api-types"><img alt="npm Version" src="https://img.shields.io/npm/v/@squarecloud/api-types"></a>
  <img alt="License" src="https://img.shields.io/npm/l/@squarecloud/api-types">
  <img alt="Downloads" src="https://img.shields.io/npm/dw/@squarecloud/api-types">
</div>

<table>
<tr>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/types-dark.png"><img alt="A type with its fields" src="https://cdn.squarecloud.app/png/github/tile/types-light.png" width="100%"></picture><br><b>Requests and responses</b><br>Every route of the REST API.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/lint-dark.png"><img alt="An editor that underlines a mistake" src="https://cdn.squarecloud.app/png/github/tile/lint-light.png" width="100%"></picture><br><b>Mistakes found early</b><br>The compiler checks before you run.</td>
<td width="33%" valign="top"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/tile/braces-dark.png"><img alt="Two braces" src="https://cdn.squarecloud.app/png/github/tile/braces-light.png" width="100%"></picture><br><b>Only types</b><br>Types add nothing to your bundle.</td>
</tr>
</table>

## Installation

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/install-dark.png"><img alt="One command installs the package" src="https://cdn.squarecloud.app/png/github/band/install-light.png" width="100%"></picture></p>

```bash
npm install @squarecloud/api-types
yarn add @squarecloud/api-types
pnpm add @squarecloud/api-types
bun add @squarecloud/api-types
```

## Documentation

The [API reference](https://docs.squarecloud.app/en/api-reference/introduction) describes every route, payload and error code. Most types in this package also link to their page there.

## Getting started

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/typesstart-dark.png"><img alt="The types, the API and the editor that checks them" src="https://cdn.squarecloud.app/png/github/band/typesstart-light.png" width="100%"></picture></p>

Import the types from `@squarecloud/api-types/v2`, which covers the `/v2` routes of the REST API:

```ts
import type { APIApplicationStatusPayload } from "@squarecloud/api-types/v2";

const res = await fetch(`https://api.squarecloud.app/v2/apps/${appId}/status`, {
  headers: { Authorization: process.env.SQUARECLOUD_API_KEY ?? "" },
});
const payload = (await res.json()) as APIApplicationStatusPayload;

if (payload.status === "success") {
  console.log(payload.response.cpu, payload.response.ram);
} else {
  console.error(payload.code, payload.message);
}
```

You can also import one part of the package: `common/v2`, `utils`, `payloads/v2` or `rest/v2`.

```ts
import type { RESTPostAPIApplicationCommitQuery } from "@squarecloud/api-types/rest/v2";
```

> [!NOTE]
> `@squarecloud/api-types/v2` includes `payloads/v2` and `rest/v2`, together with `common/v2` and `utils`.

## Project structure

<p align="center"><picture><source media="(prefers-color-scheme: dark)" srcset="https://cdn.squarecloud.app/png/github/band/inside-dark.png"><img alt="The project's files, its settings and its start command" src="https://cdn.squarecloud.app/png/github/band/inside-light.png" width="100%"></picture></p>

The types of each API version fall into two groups:

- Types with an `API` prefix describe data the REST API returns.
- Types with a `REST` prefix are named after a route and describe what you send to it and what it returns.

`REST` type names follow the pattern `REST<HTTP method><Type><Query|JSONBody|FormDataBody|Result|ResultPayload>`, such as `RESTPostAPIApplicationCommitQuery` or `RESTPostAPIApplicationUploadResult`.

- A name that ends with `Result` is the data the route returns.
- A name that ends with `ResultPayload` is the whole response, with the `status` envelope around the data.

The `APIErrorCode` constant lists the error codes the API returns in `code`, and each code says when it happens and what to do. The list grows over time, so treat a code you do not know as a generic failure of the HTTP status it came with.

## Related projects

- [`@squarecloud/api`](https://github.com/squarecloudofc/sdk-api-js) is the official JavaScript SDK for the Square Cloud API.
- [`@squarecloud/blob`](https://github.com/squarecloudofc/sdk-blob-js) is the official JavaScript SDK for Square Cloud Blob Storage.
- The official SDKs for [Python](https://github.com/squarecloudofc/sdk-api-py) and [Go](https://github.com/squarecloudofc/sdk-api-go) have types of their own.

## Contributing

Bug reports and pull requests are welcome at [`squarecloudofc/api-types`](https://github.com/squarecloudofc/api-types).

## License

MIT, see [LICENSE](LICENSE).

<p align="center">
  <a href="https://squarecloud.app/en/signup"><img alt="Square Cloud: all-in-one cloud hosting. Applications, databases, storage, network and AI in one place" src="https://cdn.squarecloud.app/png/github/cover/footer-en.png" width="100%"></a>
</p>
