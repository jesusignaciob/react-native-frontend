module.exports = function (api) {
  api.cache(true);
  return {
    presets: ['babel-preset-expo'],
    plugins: [
      [
        'module-resolver',
        {
          root: ['./src'],
          extensions: ['.ios.js', '.android.js', '.js', '.ts', '.tsx', '.json'],
          alias: {
            '@core': './src/core',
            '@data': './src/data',
            '@domain': './src/domain',
            '@presentation': './src/presentation',
            '@shared': './src/shared',
            '@infrastructure': './src/infrastructure',
          },
        },
      ],
    ],
  };
};

