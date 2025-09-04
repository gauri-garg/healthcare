module.exports = [
"[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/my-firebase-app/my-react-app/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript, async loader)", ((__turbopack_context__) => {

__turbopack_context__.v((parentImport) => {
    return Promise.all([
  "build/chunks/e05d0_da054fa6._.js",
  "build/chunks/[root-of-the-server]__33102110._.js"
].map((chunk) => __turbopack_context__.l(chunk))).then(() => {
        return parentImport("[turbopack-node]/transforms/postcss.ts { CONFIG => \"[project]/my-firebase-app/my-react-app/postcss.config.mjs [postcss] (ecmascript)\" } [postcss] (ecmascript)");
    });
});
}),
];