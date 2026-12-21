import esbuild from 'esbuild';
import {lessLoader} from "esbuild-plugin-less";

const options = {
    entryPoints: ['./src/index.tsx'],
    outdir: './build',
    publicPath: '/kursoversikt/',
    bundle: true,
    sourcemap: true,
    minify: true,
    loader: {
        ".svg": "file"
    },
    plugins: [lessLoader()],
};

if (process.argv.includes('--watch')) {
    const context = await esbuild.context(options);
    await context.watch();
} else {
    await esbuild.build(options);
}