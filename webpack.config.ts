import path from "node:path";
import { buildConfigWebpack } from "./config/build/buildConfigWebpack";
import { BuildEnv, BuildMode, BuildPaths } from "./config/build/types/config";

export default (env: BuildEnv) => {
    const paths: BuildPaths = {
        entry: path.resolve(__dirname, "src", "index.tsx"),
        build: path.resolve(__dirname, "build"),
        html: path.resolve(__dirname, "public", "index.html"),
    }

    const mode: BuildMode = env.mode || "development";
    const PORT = env.port || 3000;

    const isDev = mode === "development";

    const config = buildConfigWebpack({
        mode,
        paths,
        isDev,
        port: PORT,
    })

    return config;
};