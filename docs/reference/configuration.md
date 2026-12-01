# Configuration

All configuration is via environment variables. Defaults are shown below.

## Server

| Variable | Default | Description |
| --- | --- | --- |
| `PORT` or `HTTP_PORT` | `8765` | HTTP server port |
| `GRPC_PORT` | `8766` | gRPC server port. Listens on all IPv4 interfaces (`0.0.0.0`) |
| `MAX_CONNECTIONS` | `100` | Maximum concurrent connections |

## Storage

| Variable | Default | Description |
| --- | --- | --- |
| `STORAGE_TYPE` | `sqlite` | `memory` or `sqlite` |
| `SQLITE_PATH` | `./data/emulator.db` | Path to SQLite database file |
| `BLOB_PATH` | `./data/blobs` | Directory for Cloud Storage object bytes |

See [Storage modes](storage.md) for details on each storage type.

## Services

| Variable | Default | Description |
| --- | --- | --- |
| `SERVICES` | — | Comma-separated list to enable (e.g., `scheduler,tasks`) |
| `ENABLE_ALLOYDB` | `true` | Enable AlloyDB for PostgreSQL service |
| `ALLOYDB_DATA_PLANE` | `true` | Serve a real Postgres endpoint per instance; `false` for a control plane only |
| `ALLOYDB_PORT_RANGE_START` | `5540` | First port available for AlloyDB instance endpoints (after Cloud SQL's default range) |
| `ALLOYDB_PORT_RANGE_END` | `5639` | Last port available for AlloyDB instance endpoints |
| `ALLOYDB_POSTGIS` | `false` | Link PostGIS into every AlloyDB database (slower instance creation) |
| `ENABLE_PUBSUB` | `true` | Enable Pub/Sub service |
| `ENABLE_SCHEDULER` | `true` | Enable Cloud Scheduler service |
| `ENABLE_TASKS` | `true` | Enable Cloud Tasks service |
| `ENABLE_SECRETS` | `true` | Enable Secret Manager service |
| `ENABLE_STORAGE` | `true` | Enable Cloud Storage service (experimental) |
| `ENABLE_WORKFLOWS` | `true` | Enable Cloud Workflows service |
| `ENABLE_KMS` | `true` | Enable Cloud KMS service |
| `ENABLE_MEMORYSTORE` | `true` | Enable Memorystore for Valkey service |
| `ENABLE_CLOUDSQL` | `true` | Enable Cloud SQL service |
| `MEMORYSTORE_DATA_PLANE` | `true` | Spawn a real `valkey-server` per instance; `false` for metadata-only endpoints |
| `MEMORYSTORE_VALKEY_BINARY` | — | Override the resolved `valkey-server` binary path |
| `MEMORYSTORE_PORT_RANGE_START` | `6380` | First port available for data-plane instances |
| `MEMORYSTORE_PORT_RANGE_END` | `6479` | Last port available for data-plane instances |
| `CLOUDSQL_DATA_PLANE` | `true` | Serve a real Postgres server per instance; `false` for a control plane only |
| `CLOUDSQL_POSTGRES_BIN_DIR` | — | Directory of `postgres` and `initdb`. Unset searches `pg_config`, then `PATH` |
| `CLOUDSQL_POSTGRES_IMAGE` | — | Run each Cloud SQL instance in this Docker image. Unset keeps the supervised `postgres` process |
| `CLOUDSQL_PORT_RANGE_START` | `5432` | First port available for Cloud SQL instance endpoints |
| `CLOUDSQL_PORT_RANGE_END` | `5531` | Last port available for Cloud SQL instance endpoints |
| `CLOUDSQL_POSTGIS` | `false` | Accepted, and ignored for Cloud SQL. PostGIS comes from the installed server packages. AlloyDB still uses this flag |
| `ENABLE_COMPUTE` | `true` | Enable Compute Engine (Cloud Armor) service |
| `ENABLE_NETWORKSECURITY` | `true` | Enable Network Security (project-scoped address groups) |
| `COMPUTE_LISTENER_PORT` | `8787` | Cloud Armor evaluation server port |
| `COMPUTE_LISTENER_BIND` | `127.0.0.1` | Evaluation server bind (`127.0.0.1` or `0.0.0.0`). The Docker image sets `0.0.0.0` |
| `COMPUTE_ARMOR_DEFAULT_POLICY` | — | Policy to evaluate when more than one security policy exists |

## Logging

| Variable | Default | Description |
| --- | --- | --- |
| `LOG_LEVEL` | `info` | `debug`, `info`, `warn`, or `error` |
| `LOG_FORMAT` | `json` | `json` or `pretty` |

## Authentication

| Variable | Default | Description |
| --- | --- | --- |
| `AUTH_ENABLED` | `false` | Enable authentication |
| `AUTH_MODE` | `bypass` | `bypass`, `mock`, or `validate` |
| `MOCK_PROJECT_ID` | `kinglet-project` | Default project ID |

## Example: custom configuration

```bash
docker run -d \
  -p 9000:9000 \
  -e HTTP_PORT=9000 \
  -e STORAGE_TYPE=memory \
  -e LOG_LEVEL=debug \
  -e LOG_FORMAT=pretty \
  -e SERVICES=scheduler,tasks \
  ghcr.io/gauthamchandra/kinglet:latest
```
