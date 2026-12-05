import nextra from "nextra";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Set up Nextra with its configuration
const withNextra = nextra({
  contentDirBasePath: "/docs",
});

// Export the final Next.js config with Nextra included
export default withNextra({
  output: "export",
  images: {
    unoptimized: true, // mandatory, otherwise won't export
  },
  outputFileTracingRoot: path.join(__dirname, "../../"),
});
