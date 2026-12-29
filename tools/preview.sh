#!/usr/bin/env bash
# Publishes fresh public previews for the four landing bundles, then pushes the new links.
main() {
  set -u
  local base="${REPO_BASE:-https://github.com/Ashaheen892}" work ok="" bad="" n
  work="$HOME/salla-previews/$(date +%Y%m%d-%H%M%S)"; mkdir -p "$work"
  if ! command -v git >/dev/null || ! command -v npx >/dev/null; then
    echo "محتاج Git و Node.js على الجهاز: https://nodejs.org"; return 1
  fi
  signed_in() { [ -n "${TW_PREVIEW_TOKEN:-}" ] || grep -q '"access_token"' "$HOME/.salla/config.json" 2>/dev/null; }
  login() { echo "سيفتح المتصفح، اضغط «تفويض»."; npx -y @salla.sa/cli login </dev/tty; }
  signed_in || login
  for n in sports camping dates grooming; do
    echo; echo "=== $n ==="
    git clone -q --depth 1 "$base/tw-$n-landing" "$work/$n" || { bad="$bad $n"; continue; }
    cd "$work/$n" || continue
    npx -y pnpm@10 install --frozen-lockfile --silent || { bad="$bad $n"; continue; }
    if ! npx -y pnpm@10 exec tw-preview; then
      login; npx -y pnpm@10 exec tw-preview || { bad="$bad $n"; continue; }
    fi
    git add twilight-bundle.json
    git diff --cached --quiet || git -c user.name=Ashaheen892 -c user.email=40238286+Ashaheen892@users.noreply.github.com commit -qm "Refresh public preview"
    if git push -q origin HEAD:main; then ok="$ok $n"
    else bad="$bad $n"; echo "لم يُرفع الرابط إلى GitHub. الرابط:"; grep -m2 public_preview_url twilight-bundle.json; fi
  done
  echo; echo "تم:${ok:- لا شيء}"; [ -z "$bad" ] || echo "لم يكتمل:$bad"
}
main "$@"
