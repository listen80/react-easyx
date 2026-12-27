// craco.config.js
// 保留 CRA5（react-scripts）的默认构建链路，仅覆写 webpack：
// 把 React / ReactDOM 作为外部依赖，不打进 bundle，
// 由 public/index.html 里的 jsDelivr UMD 脚本提供全局 React / ReactDOM。
module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.externals = {
        react: 'React',
        'react-dom': 'ReactDOM',
      };
      return webpackConfig;
    },
  },
};
