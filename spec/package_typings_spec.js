import { spawnSync } from "node:child_process";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";

const require = createRequire(import.meta.url);

describe("CommonJS package typings", function () {
    it("should type-check named XMLBuilder and XMLParser imports", function () {
        const fixture = fileURLToPath(new URL("./typings/commonjs-test.cts", import.meta.url));
        const result = spawnSync(process.execPath, [
            require.resolve("typescript/bin/tsc"), "--noEmit", "--strict",
            "--module", "Node16", fixture,
        ], { encoding: "utf8" });

        if (result.error) throw result.error;
        expect(result.status).withContext(result.stdout + result.stderr).toBe(0);
    });
});
