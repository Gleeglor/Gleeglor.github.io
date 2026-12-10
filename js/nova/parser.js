// Parsing systems. Pure functions: text and data in, text and data out.

const PLACEHOLDER = /\{\{\s*([A-Za-z0-9_.]+)\s*\}\}/g;

// A composite may contain another composite. Expansion repeats until nothing
// changes, with this cap so a composite that refers to itself cannot loop.
export const MAX_COMPOSITE_DEPTH = 5;

function expandOnce(text, config) {
    return text.replace(PLACEHOLDER, (match, name) => {
        const composite = config.composites?.[name];
        return composite ? composite.value : match;
    });
}

// Pass 1: replace every composite with its own text. That text may contain
// field placeholders, which is why a second pass is needed.
export function expandComposites(text, config) {
    let current = text;
    for (let depth = 0; depth < MAX_COMPOSITE_DEPTH; depth++) {
        const next = expandOnce(current, config);
        if (next === current) break;
        current = next;
    }
    return current;
}

// Pass 2: split the text into parts and resolve each field placeholder
// against one database row. Returns parts instead of a string so the caller
// can decide how to show them.
export function fillValues(text, config, row) {
    const parts = [];
    let last = 0;
    for (const match of text.matchAll(PLACEHOLDER)) {
        if (match.index > last) parts.push({ kind: "text", text: text.slice(last, match.index) });
        parts.push(resolveField(match[1], match[0], config, row));
        last = match.index + match[0].length;
    }
    if (last < text.length) parts.push({ kind: "text", text: text.slice(last) });
    return parts;
}

function resolveField(name, raw, config, row) {
    const field = config.fields?.[name];
    if (!field) return { kind: "unknown", text: raw, name };
    const value = row?.[field.column];
    if (value === undefined || value === null || value === "") {
        return { kind: "default", text: field.default ?? "", name };
    }
    return { kind: "value", text: String(value), name };
}

export function partsToText(parts) {
    return parts.map((part) => part.text).join("");
}

// The whole parser: two passes.
export function parse(template, config, row) {
    const expanded = expandComposites(template, config);
    const parts = fillValues(expanded, config, row);
    return { expanded, parts, text: partsToText(parts) };
}

// Checks a config object and returns a list of problems (empty when fine).
// columns: the column names of the table, when known.
export function validateConfig(config, columns = null) {
    if (typeof config !== "object" || config === null || Array.isArray(config)) {
        return ["Config must be an object."];
    }
    const problems = [];
    if (typeof config.table !== "string") problems.push('"table" must be a string.');
    if (typeof config.key !== "string") problems.push('"key" must be a string.');
    else if (columns && !columns.includes(config.key)) problems.push(`Key "${config.key}" is not a column of the table.`);
    for (const [name, field] of Object.entries(config.fields ?? {})) {
        if (typeof field?.column !== "string") problems.push(`Field ${name} needs a "column".`);
        else if (columns && !columns.includes(field.column)) problems.push(`Field ${name} points at "${field.column}", which is not a column.`);
    }
    for (const [name, composite] of Object.entries(config.composites ?? {})) {
        if (typeof composite?.value !== "string") problems.push(`Composite ${name} needs a "value".`);
        if (config.fields?.[name]) problems.push(`${name} is both a field and a composite.`);
    }
    return problems;
}
