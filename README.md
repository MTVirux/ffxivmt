# FFXIV Market Tools
[![Codacy Badge](https://app.codacy.com/project/badge/Grade/88b5598c6c3e4a7c94380ecac84d2ed4)](https://app.codacy.com/gh/MTVirux/ffxivmt/dashboard?utm_source=gh&utm_medium=referral&utm_content=&utm_campaign=Badge_grade)

FFXIV Market Tools uses sales data from Universalis to help Final Fantasy XIV players decide what to craft, where to sell and how to spend their currencies.

[Open the market dashboard](https://mtvirux.app) · [Check service status](https://mtvirux.app/status)

## :bar_chart: Market tools

| Tool | What you can do |
| --- | --- |
| [Gilflux rankings](https://mtvirux.app/gilflux) | See which items move the most gil on a World, across a data center or across a region. |
| [Currency efficiency](https://mtvirux.app/tools/currency-efficiency-calculator) | Compare the gil you could earn per token, scrip or seal. |
| [GC seals](https://mtvirux.app/tools/gc-seals-calculator) | Find inexpensive items to buy or craft for Grand Company Expert Deliveries. |
| [Item product profit](https://mtvirux.app/tools/item-product-profit-calculator) | Start with a material and compare the profit from crafting different products. |
| [Buyer search](https://mtvirux.app/tools/buyer-search) | Look up a character's market board purchases. |
| [Mannequin sales](https://mtvirux.app/tools/mannequin-sales) | Browse recent retainer mannequin sales by World, data center or region. |

## How it works

The [worker](docker/ws_worker/WsWorker) receives sales over the Universalis WebSocket feed.
The [ASP.NET Core API](backend/Ffmt.Api) targets .NET 9 and uses ScyllaDB for storage and Elasticsearch for search.
The [frontend](frontend) uses React, TypeScript and Vite. Nginx serves the built application behind Caddy.

## Hosting requirements

The [deployment guide](spooky_docs/deployment.md) covers the two-VM Hetzner setup and the [Terraform module](https://github.com/MTVirux/ffxivmt-tf) it uses.

- **Application host** — Linux with Docker and Compose, DNS pointing to the host, and ports 80 and 443 available for Caddy. The app needs access to ScyllaDB over the private network.
- **Database host** — Docker and Compose with persistent storage for ScyllaDB. The [database override](docker-compose.scylla-vm.yml) mounts data under `/mnt/scylla-data` and binds CQL to the private IP on port 9042.

For sizing, the guide uses CCX13 and CCX23 instances with a 100 GB ScyllaDB volume as an example.
The [Compose file](docker-compose.yml) caps ScyllaDB at `6g`, Elasticsearch at `1g` and Redis at `384m`.
Allow additional memory for the OS, application, worker and builds. The deployment guide gives no measured CPU, RAM or disk minimum.
