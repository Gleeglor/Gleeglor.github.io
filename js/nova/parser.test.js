// Run with: node --test js/nova/
import { test } from "node:test";
import assert from "node:assert/strict";
import { expandComposites, fillValues, parse, validateConfig, MAX_COMPOSITE_DEPTH } from "./parser.js";
import { defaultConfig, rows, defaultTemplate } from "./data.js";

const config = {
    table: "customers",
    key: "customer_id",
    fields: {
        FIRST_NAME: { column: "first_name", label: "First name", default: "resident" },
        LAST_NAME: { column: "last_name", label: "Last name", default: "" },
    },
    composites: {
        FULL_NAME: { label: "Full name", value: "{{FIRST_NAME}} {{LAST_NAME}}" },
        GREETING: { label: "Greeting", value: "Dear {{FULL_NAME}}," },
    },
};
const row = { customer_id: 1, first_name: "Sanne", last_name: "de Vries", secret: "hidden" };

test("fills a field from the row", () => {
    assert.equal(parse("Hi {{FIRST_NAME}}", config, row).text, "Hi Sanne");
});

test("allows spaces inside the braces", () => {
    assert.equal(parse("Hi {{ FIRST_NAME }}", config, row).text, "Hi Sanne");
});

test("pass 1 expands a composite into field placeholders", () => {
    assert.equal(expandComposites("{{FULL_NAME}}", config), "{{FIRST_NAME}} {{LAST_NAME}}");
});

test("a field inside a composite is filled in pass 2", () => {
    assert.equal(parse("{{FULL_NAME}}", config, row).text, "Sanne de Vries");
});

test("a composite inside a composite is expanded", () => {
    assert.equal(parse("{{GREETING}}", config, row).text, "Dear Sanne de Vries,");
});

test("a composite that refers to itself stops at the depth cap", () => {
    const loop = { ...config, composites: { LOOP: { value: "x{{LOOP}}" } } };
    assert.equal(expandComposites("{{LOOP}}", loop), "x".repeat(MAX_COMPOSITE_DEPTH) + "{{LOOP}}");
});

test("uses the default when the value is empty or missing", () => {
    assert.equal(parse("Hi {{FIRST_NAME}}", config, { first_name: "" }).text, "Hi resident");
    assert.equal(parse("Hi {{FIRST_NAME}}", config, {}).text, "Hi resident");
});

test("a column that is not in the config stays unresolved", () => {
    const parts = fillValues("{{secret}} {{SECRET}}", config, row);
    assert.deepEqual(parts.filter((part) => part.kind !== "text").map((part) => part.kind), ["unknown", "unknown"]);
    assert.equal(parse("{{secret}}", config, row).text, "{{secret}}");
});

test("text without placeholders is returned unchanged", () => {
    assert.equal(parse("No placeholders { here }", config, row).text, "No placeholders { here }");
});

test("validateConfig accepts the demo config and reports problems", () => {
    assert.deepEqual(validateConfig(defaultConfig, Object.keys(rows[0])), []);
    assert.deepEqual(validateConfig([]), ["Config must be an object."]);
    assert.equal(validateConfig({ ...config, key: "nope" }, Object.keys(row)).length, 1);
    assert.equal(validateConfig({ ...config, composites: { FIRST_NAME: { value: "x" } } }).length, 1);
});

test("the demo template never shows the internal note", () => {
    for (const demoRow of rows) {
        assert.ok(!parse(defaultTemplate, defaultConfig, demoRow).text.includes(demoRow.internal_note));
    }
});
