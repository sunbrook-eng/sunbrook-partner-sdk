# Bundling `@sunbrook/edi-kit` in Webpack 5

Webpack 5 removed automatic Node.js core polyfills. If you bundle `@sunbrook/edi-kit` for an internal browser tool, install `buffer` and `stream-browserify` and configure `resolve.fallback`:

```js
module.exports = {
  resolve: {
    fallback: {
      buffer: require.resolve("buffer/"),
      stream: require.resolve("stream-browserify"),
      crypto: false,
    },
  },
};
```

Note: never ship Sunbrook API credentials or webhook signing secrets in client-side JavaScript bundles; use this setup strictly for offline EDI file inspection.
