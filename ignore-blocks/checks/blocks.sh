. "$(dirname "$0")/lib.sh"
says "a block ignores every error in it, and nothing after it" "8:2345" <<'T'
// @ts-ignore-start
import { a } from "not-installed";
import {
  b,
} from "also-not-installed";
takes("x");
// @ts-ignore-end
takes("y");
T
says "a block with a code ignores only that error" "3:2554" <<'T'
/* @ts-ignore-start TS2345: their types are wrong */
takes("x");
takes(1, 2);
/* @ts-ignore-end */
T
says "blocks inside blocks" "7:2345" <<'T'
// @ts-ignore-start
// @ts-ignore-start TS2554
takes("x");
// @ts-ignore-end
takes(1, 2);
// @ts-ignore-end
takes("y");
T
says "an expected block must have an error" "5:2578" <<'T'
// @ts-expect-error-start
takes("x");
takes("y");
// @ts-expect-error-end
// @ts-expect-error-start
takes(1);
// @ts-expect-error-end
T
says "a code on one line" "4:2554 5:2578" <<'T'
// @ts-ignore TS2345
takes("x");
// @ts-ignore ts(2345)
takes(1, 2);
// @ts-expect-error TS2345, TS2322
takes(1);
// @ts-expect-error TS2345, TS2554: not yet
takes(1, 2);
T
says "half a block is an error" "1:100020 2:100020" <<'T'
// @ts-ignore-end
// @ts-ignore-start
takes("x");
T
says "blocks in JSX" "7:2322" b.tsx <<'T'
declare namespace JSX { interface IntrinsicElements { b: { n?: number; children?: any } } }
const x = <b>
  {/* @ts-ignore-start */}
  <b n="1" />
  <b n="2" />
  {/* @ts-ignore-end */}
  <b n="3" />
</b>;
T
says "blocks in JavaScript" "5:2345" c.js <<'T'
// @ts-ignore-start
takes("x");
takes("y");
// @ts-ignore-end
takes("z");
T
echo "OK: blocks and error codes work"
