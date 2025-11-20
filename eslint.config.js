export default [
    {
        files: ["src/**/*.js"],
        languageOptions: {
            ecmaVersion: "latest",
            sourceType: "module"
        },
        rules: {
            // Conventions de nommage
            "camelcase": ["error", {
                "properties": "always",
                "ignoreDestructuring": false
            }],

            // Style de code
            "semi": ["error", "always"],
            "quotes": ["error", "double", { "allowTemplateLiterals": true }],
            "indent": ["error", 4],
            "comma-dangle": ["error", "never"],

            // Bonnes pratiques
            "no-unused-vars": ["warn", {
                "vars": "all",
                "args": "after-used",
                "ignoreRestSiblings": true
            }],
            // "no-console": ["warn", { "allow": ["warn", "error"] }],
            "prefer-const": "error",
            "no-var": "error",

            // Structure
            "curly": ["error", "all"],
            "brace-style": ["error", "1tbs"],
            "object-curly-spacing": ["error", "always"]
        }
    }
];