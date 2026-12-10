// Data only. Everything here is made up for the demo.

// What a developer hands to Nova Particles: a table, a key, and the fields
// that may be used. Fields that are not listed here are not available.
export const defaultConfig = {
    table: "customers",
    key: "customer_id",
    fields: {
        FIRST_NAME: { column: "first_name", label: "First name", default: "resident" },
        LAST_NAME: { column: "last_name", label: "Last name", default: "" },
        CITY: { column: "city", label: "City", default: "your municipality" },
        SUBSIDY: { column: "subsidy_name", label: "Subsidy scheme", default: "your request" },
    },
    composites: {
        FULL_NAME: { label: "Customer full name", value: "{{FIRST_NAME}} {{LAST_NAME}}" },
        SIGN_OFF: { label: "Sign-off", value: "Kind regards,\nEnergy desk {{CITY}}" },
    },
};

// The "customers" table. internal_note is in the table but not in the config,
// so no message can ever show it.
export const rows = [
    { customer_id: 1, first_name: "Sanne", last_name: "de Vries", city: "Alkmaar", subsidy_name: "roof insulation", internal_note: "called twice" },
    { customer_id: 2, first_name: "Jeroen", last_name: "Bakker", city: "Heiloo", subsidy_name: "heat pump", internal_note: "prefers email" },
    { customer_id: 3, first_name: "Lotte", last_name: "Visser", city: "", subsidy_name: "floor insulation", internal_note: "city missing" },
];

export const defaultTemplate =
    "Dear {{FULL_NAME}},\n\n" +
    "We received your request for {{SUBSIDY}} in {{CITY}}.\n" +
    "Internal: {{INTERNAL_NOTE}}\n\n" +
    "{{SIGN_OFF}}";
