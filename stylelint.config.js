const token = "var\\(--[\\w-]+\\)";
const allowed = new RegExp(
  "^(?:" +
    token +
    "|0|auto|inherit|normal)(?: +(?:" +
    token +
    "|0|auto|inherit|normal))*$",
);
export default {
  rules: {
    "color-no-invalid-hex": true,
    "property-no-unknown": true,
    "declaration-property-value-allowed-list": {
      "/^(?:margin|padding|gap|row-gap|column-gap|font-size|font-weight|line-height|border.*radius)(?:-.*)?$/":
        [allowed],
      "/^(?:color|background-color|.*-color|fill|stroke)$/": [
        allowed,
        "currentColor",
        "transparent",
      ],
    },
    "declaration-property-value-disallowed-list": {
      "/.*/": [
        "/#[a-fA-F0-9]{3,8}\\b|(?:rgb|hsl|hwb|lab|lch|oklab|oklch|color)\\w*\\(/i",
      ],
    },
    "color-named": "never",
    "property-disallowed-list": ["font"],
  },
  overrides: [
    {
      files: ["src/theme.css"],
      rules: {
        "declaration-property-value-disallowed-list": null,
        "declaration-property-value-allowed-list": null,
      },
    },
  ],
};
