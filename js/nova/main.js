import { defaultConfig, rows, defaultTemplate } from "./data.js";
import { parse, validateConfig } from "./parser.js";

// State: one plain object. Systems below read it and draw from it.
const state = {
    config: structuredClone(defaultConfig),
    configProblems: [],
    rows,
    selectedKey: String(rows[0][defaultConfig.key]),
    template: defaultTemplate,
};

const el = (id) => document.getElementById(id);

const escapeHtml = (text) =>
    text.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);

const keyOf = (row) => String(row[state.config.key]);
const selectedRow = () => state.rows.find((row) => keyOf(row) === state.selectedKey) ?? state.rows[0];

// --- Render systems. Each one draws a single panel from the state. ---

function renderRecordPicker() {
    el("nova-record").innerHTML = state.rows
        .map((row) => {
            const key = keyOf(row);
            const name = [row.first_name, row.last_name].filter(Boolean).join(" ") || "(no name)";
            const selected = row === selectedRow() ? "selected" : "";
            return `<option value="${escapeHtml(key)}" ${selected}>${escapeHtml(state.config.key)} ${escapeHtml(key)}: ${escapeHtml(name)}</option>`;
        })
        .join("");
}

function renderRow() {
    const row = selectedRow() ?? {};
    const allowed = new Set(Object.values(state.config.fields ?? {}).map((field) => field.column));
    el("nova-row").innerHTML = Object.entries(row)
        .map(([column, value]) => {
            const open = allowed.has(column) || column === state.config.key;
            return `<tr class="${open ? "" : "nova-blocked"}"><td>${escapeHtml(column)}</td><td>${escapeHtml(String(value)) || "<em>empty</em>"}</td><td>${open ? "" : "not in config"}</td></tr>`;
        })
        .join("");
}

function renderPalette() {
    const button = (name, label, kind) =>
        `<button type="button" class="nova-chip nova-chip-${kind}" data-insert="{{${escapeHtml(name)}}}" title="{{${escapeHtml(name)}}}">${escapeHtml(label ?? name)}</button>`;
    el("nova-palette").innerHTML =
        Object.entries(state.config.fields ?? {}).map(([name, field]) => button(name, field.label, "field")).join("") +
        Object.entries(state.config.composites ?? {}).map(([name, composite]) => button(name, composite.label, "composite")).join("");
}

function renderOutput() {
    const result = parse(state.template, state.config, selectedRow());
    el("nova-pass1").textContent = result.expanded;
    el("nova-pass2").innerHTML = result.parts
        .map((part) => (part.kind === "text" ? escapeHtml(part.text) : `<span class="nova-${part.kind}" title="${escapeHtml(part.name)}">${escapeHtml(part.text)}</span>`))
        .join("");
}

function renderConfigProblems() {
    el("nova-config-error").textContent = state.configProblems.join(" ");
}

// One render system per panel.
const renderSystems = [renderRecordPicker, renderRow, renderPalette, renderOutput, renderConfigProblems];
const render = () => renderSystems.forEach((system) => system());

// --- Input systems. Each one copies one kind of user input into the state. ---

function onTemplateInput(event) {
    state.template = event.target.value;
    render();
}

function onRecordChange(event) {
    state.selectedKey = event.target.value;
    render();
}

function onConfigInput(event) {
    try {
        const config = JSON.parse(event.target.value);
        state.configProblems = validateConfig(config, Object.keys(state.rows[0]));
        if (state.configProblems.length === 0) {
            const row = selectedRow();
            state.config = config;
            state.selectedKey = keyOf(row);
        }
    } catch (error) {
        state.configProblems = ["Not valid JSON: " + error.message];
    }
    render();
}

function onPaletteClick(event) {
    const insert = event.target.dataset.insert;
    if (!insert) return;
    const box = el("nova-template");
    const start = box.selectionStart ?? box.value.length;
    box.setRangeText(insert, start, box.selectionEnd ?? start, "end");
    state.template = box.value;
    box.focus();
    render();
}

function onReset() {
    const row = selectedRow();
    state.config = structuredClone(defaultConfig);
    state.selectedKey = keyOf(row);
    state.configProblems = [];
    state.template = defaultTemplate;
    el("nova-template").value = state.template;
    el("nova-config").value = JSON.stringify(state.config, null, 2);
    render();
}

el("nova-template").value = state.template;
el("nova-config").value = JSON.stringify(state.config, null, 2);
el("nova-template").addEventListener("input", onTemplateInput);
el("nova-record").addEventListener("change", onRecordChange);
el("nova-config").addEventListener("input", onConfigInput);
el("nova-palette").addEventListener("click", onPaletteClick);
el("nova-reset").addEventListener("click", onReset);
render();
