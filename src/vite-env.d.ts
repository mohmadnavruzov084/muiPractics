/// <reference types="vite/client" />
/// <reference types="vite-plugin-svgr/client" />

// Явное объявление для SVG с суффиксом ?react
declare module "*.svg?react" {
  import * as React from "react";
  const ReactComponent: React.FunctionComponent<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}

// Объявление для обычного импорта SVG
declare module "*.svg" {
  import * as React from "react";
  export const ReactComponent: React.FunctionComponent<
    React.SVGProps<SVGSVGElement>
  >;
  const src: string;
  export default src;
}
