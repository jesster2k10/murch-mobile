module.exports = {
  presets: [
    'module:metro-react-native-babel-preset',
    'module:react-native-dotenv',
  ],
  plugins: [
    ['relay', {artifactDirectory: './app/__generated__'}],
    [
      'module-resolver',
      {
        root: ['./'],
        alias: {
          generated: './app/__generated__',
          assets: './app/assets',
          components: './app/components',
          lib: './app/lib',
          hooks: './app/hooks',
          features: './app/features',
          navigation: './app/navigation',
          screens: './app/screens',
          stores: './app/stores',
          theme: './app/theme',
          utils: './app/lib/utils',
          mutations: './app/relay/mutations',
          subscriptions: './app/relay/subscriptions',
          services: './app/services',
          actions: './app/redux/actions',
          selectors: './app/redux/selectors',
          sagas: './app/redux/sagas',
          config: './app/config',
          static: './app/config/static',
          relay: './app/relay',
          helpers: './app/helpers',
        },
      },
    ],
    [
      '@babel/plugin-transform-modules-commonjs',
      {
        strictMode: false,
        allowTopLevelThis: true,
        loose: true,
      },
    ],
    ['@babel/plugin-proposal-decorators', {legacy: true}],
  ],
}
