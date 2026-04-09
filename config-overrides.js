const { container } = require('webpack');

const { ModuleFederationPlugin } = container;

module.exports = function override(config) {
  config.output.publicPath = 'auto';
  config.output.uniqueName = 'mfe7';
  config.optimization.runtimeChunk = false;

  config.plugins.push(
    new ModuleFederationPlugin({
      name: 'mfe7',
      filename: 'remoteEntry.js',
      exposes: {
        './web-components': './src/bootstrap'
      }
    })
  );

  return config;
};

module.exports.devServer = function overrideDevServer(configFunction) {
  return function configuredDevServer(proxy, allowedHost) {
    const config = configFunction(proxy, allowedHost);

    config.port = 4902;
    config.headers = {
      ...(config.headers || {}),
      'Access-Control-Allow-Origin': '*'
    };

    return config;
  };
};
