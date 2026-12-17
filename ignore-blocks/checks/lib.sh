# Shared by the checks: the tsc that was just built, and a folder for the files it looks at.
set -eu
TSC="${TSC_BIN:-${MODJOLT_BUILD:-}/tsc}"
[ -x "$TSC" ] || { echo "no built tsc in ${MODJOLT_BUILD:-} (run the build first)"; exit 2; }
DIR="$(mktemp -d "${TMPDIR:-/tmp}/ts-ignore.XXXXXX")"
trap 'rm -rf "$DIR"' EXIT
cd "$DIR"
echo 'declare function takes(n: number): void;' > takes.d.ts
fail() { echo "FAIL: $1"; echo "--- tsc said:"; cat out; exit 1; }
# says <what> <expected "line:code" list> [file] : the errors tsc gives for the text on standard input
says() {
  file="${3:-a.ts}"; cat > "$file"
  "$TSC" --strict --noEmit --types "" --jsx preserve --allowJs --checkJs --pretty false takes.d.ts "$file" > out 2>&1 || true
  got="$(sed -n "s/^$file(\([0-9]*\),[0-9]*): error TS\([0-9]*\):.*/\1:\2/p" out | tr '\n' ' ' | sed 's/ $//')"
  [ "$got" = "$2" ] || fail "$1: expected '$2', got '$got'"
  echo "ok: $1"
}
