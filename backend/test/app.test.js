import assert from "node:assert/strict";
import test from "node:test";
import app from "../app.js";

const startTestServer = () => new Promise((resolve) => {
    const server = app.listen(0, "127.0.0.1", () => resolve(server));
});

test("health smoke test returns the application welcome response", async (t) => {
    const server = await startTestServer();
    t.after(() => server.close());

    const response = await fetch(`http://127.0.0.1:${server.address().port}/`);
    const body = await response.json();

    assert.equal(response.status, 200);
    assert.deepEqual(body, {
        success: true,
        message: "Welcome to SQL AI Agent Server",
        version: "1.0.0"
    });
});

test("unknown routes return a JSON 404 response", async (t) => {
    const server = await startTestServer();
    t.after(() => server.close());

    const response = await fetch(`http://127.0.0.1:${server.address().port}/does-not-exist`);
    const body = await response.json();

    assert.equal(response.status, 404);
    assert.equal(body.success, false);
    assert.match(body.message, /Not Found/);
});
