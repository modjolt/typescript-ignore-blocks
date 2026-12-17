. "$(dirname "$0")/lib.sh"
says "no comments, no change" "1:2345 2:2554" <<'T'
takes("x");
takes(1, 2);
T
says "@ts-ignore ignores the next line only" "3:2345" <<'T'
// @ts-ignore
takes("x");
takes("y");
T
says "a reason after the comment is only a reason" "" <<'T'
// @ts-ignore see ticket TS2554, not a code for this comment
takes("x");
// @ts-expect-error: TODO 2554
takes("x");
/* @ts-ignore */
takes("x");
T
says "an unused @ts-expect-error is an error" "1:2578" <<'T'
// @ts-expect-error
takes(1);
T
says "@ts-nocheck is for the file" "" <<'T'
// @ts-nocheck
takes("x");
takes(1, 2);
T
echo "OK: comments without a block or a code do what they did"
