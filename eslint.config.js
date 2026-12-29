import ts from "typescript-eslint";
export default [
  ...ts.configs.recommended,
  {
    files: ["**/*.tsx"],
    rules: {
      "no-restricted-syntax": [
        "error",
        {
          selector:
            "JSXOpeningElement[name.name=/^(button|input|select|textarea)$/]",
          message: "SEED React 컴포넌트를 사용하세요.",
        },
        {
          selector:
            "JSXAttribute[name.name=/^(style|color|bgcolor|fill|stroke|fontSize)$/]",
          message: "공통 테마와 CSS 클래스를 사용하세요.",
        },
      ],
    },
  },
];
