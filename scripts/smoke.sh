#!/usr/bin/env bash
# Smoke test for Studio OS (loopback or public HTTPS origin).
# Usage: bash scripts/smoke.sh <origin>
set -euo pipefail

ORIGIN="${1:?origin URL required (e.g. http://127.0.0.1:3200 or https://studio.ibrahimzahir.com)}"
ORIGIN="${ORIGIN%/}"

check_page() {
  local path="$1"
  local must_contain="$2"
  local must_not_contain="${3:-}"
  local body=""
  local attempt=1
  while [ "$attempt" -le 5 ]; do
    if body="$(curl -fsS --max-time 20 "${ORIGIN}${path}" 2>/dev/null)"; then
      # No pipe to grep -q: on pages over 64 KB it exits early and pipefail reports a false failure.
      if [[ "$body" == *"$must_contain"* ]]; then
        if [[ -n "$must_not_contain" && "$body" == *"$must_not_contain"* ]]; then
          echo "FAIL ${path}: found forbidden content '${must_not_contain}'" >&2
          exit 1
        fi
        echo "OK   ${path}"
        return 0
      fi
    fi
    attempt=$((attempt + 1))
    sleep 3
  done
  echo "FAIL ${path}: missing expected content '${must_contain}'" >&2
  echo "--- BODY HEAD ---" >&2
  printf '%s' "$body" | head -c 600 >&2
  echo "" >&2
  exit 1
}

check_page "/preview" "Studio OS"
check_page "/products" "Dockly"
check_page "/products/mobile-detailing-planner" "Mobile Detailing Business Planner" "Product Not Found"
check_page "/products/str-welcome-guide" "Short-Term Rental Guest Welcome Book" "Product Not Found"
check_page "/products/2027-book-bingo-reading-journal" "2027 Book Bingo" "Product Not Found"
check_page "/products/2027-vision-life-binder" "2027 Vision" "Product Not Found"
check_page "/tools/pin-reel-studio" "Pin &amp; Reel Studio"
check_page "/book-bingo-2027" "2027 Book Bingo"
check_page "/vision-binder-2027" "2027 Vision"
check_page "/noor" "Noor Family Studio"
check_page "/rss.xml" "<rss version=\"2.0\""
check_page "/rss.xml" "mdp-pin-01-job-costing"

# Verify dynamic 1000x1500 Pinterest pin PNG renderer returns 200 image/png
pin_headers="$(curl -fsSI --max-time 15 "${ORIGIN}/pins/feed/mdp-auto-05-margin-vs-markup.png")"
if ! printf '%s' "$pin_headers" | grep -iq '^content-type:.*image/png'; then
  echo "FAIL /pins/feed/mdp-auto-05-margin-vs-markup.png: did not return image/png" >&2
  exit 1
fi
echo "OK   /pins/feed/mdp-auto-05-margin-vs-markup.png (image/png)"

echo "All Studio OS smoke checks passed against ${ORIGIN}."
