#!/bin/sh
set -eu

expected_version=""

while [ "$#" -gt 0 ]; do
  case "$1" in
    --expected-version)
      if [ "$#" -lt 2 ]; then
        echo "missing value for --expected-version" >&2
        exit 64
      fi
      expected_version="$2"
      shift 2
      ;;
    *)
      echo "unknown argument: $1" >&2
      exit 64
      ;;
  esac
done

if ! command -v deno >/dev/null 2>&1; then
  echo "MISSING deno"
  echo "INSTALL_DOCS https://docs.deno.com/runtime/getting_started/installation/"
  echo "RELEASES https://github.com/denoland/deno/releases"
  echo "SUGGEST_INSTALL curl -fsSL https://deno.land/install.sh | sh"
  exit 1
fi

installed_version="$(deno --version | awk 'NR==1 {print $2}')"
echo "INSTALLED ${installed_version}"

if [ -n "${expected_version}" ] && [ "${installed_version}" != "${expected_version}" ]; then
  echo "VERSION_DIFF installed=${installed_version} expected=${expected_version}"
  echo "SUGGEST_UPGRADE deno upgrade"
  exit 2
fi

echo "OK"
