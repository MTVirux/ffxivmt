#!/bin/bash

replication_factor=${SCYLLA_REPLICATION_FACTOR:-1}
if [[ ! $replication_factor =~ ^[1-9][0-9]*$ ]]; then
  echo "SCYLLA_REPLICATION_FACTOR must be a positive integer" >&2
  exit 1
fi

exec /docker-entrypoint.py "$@" &

until cqlsh -e "SELECT NOW() FROM system.local;"; do
  echo "Unavailable: sleeping at $(date)"
  sleep 1
done

# /startup_scripts is bind-mounted from scripts/cql/schema - idempotent DDL only.
for f in /startup_scripts/*.cql; do
  echo "Running script: $f" >> /init.log
  if [[ $f == */01_keyspace.cql ]]; then
    # Keep the mounted schema valid for standalone cqlsh and render only in memory.
    ddl=$(<"$f") || exit 1
    pattern="'replication_factor'[[:space:]]*:[[:space:]]*[0-9]+"
    if [[ ! $ddl =~ $pattern ]]; then
      echo "Missing replication_factor in $f" >&2
      exit 1
    fi
    ddl=${ddl/"${BASH_REMATCH[0]}"/"'replication_factor': $replication_factor"}
    cqlsh -e "$ddl" >> /init.log || exit 1
  else
    cqlsh -f "$f" >> /init.log
  fi
done

while true; do sleep 1000; done
