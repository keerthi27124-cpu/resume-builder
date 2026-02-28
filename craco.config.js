module.exports = {
  webpack: {
    configure: (webpackConfig) => {
      webpackConfig.ignoreWarnings = [
        {
          module: /html2pdf\.js/,
        },
      ];
      return webpackConfig;
    },
  },
};