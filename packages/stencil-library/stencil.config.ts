import { Config } from "@stencil/core";
import { reactOutputTarget } from "@stencil/react-output-target";

export const config: Config = {
  namespace: "stencil-library",
  outputTargets: [
    {
      type: "dist",
      esmLoaderPath: "../loader",
    },
    {
      type: "dist-custom-elements",
      customElementsExportBehavior: "auto-define-custom-elements",
      externalRuntime: false,
    },
    {
      type: "docs-readme",
    },
    reactOutputTarget({
      componentCorePackage: "@repo/stencil-library",
      proxiesFile:
        "../../../packages/react-wrapper/src/components/stencil-generated/index.ts",
    }),
  ],
  testing: {
    browserHeadless: "shell",
  },
};
