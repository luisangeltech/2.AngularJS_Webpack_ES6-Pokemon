const path = require('node:path');

const rootDirectory = __dirname;

module.exports = {
  entry: './app/app.module.js',
  output: {
    path: path.resolve(rootDirectory, 'bin'),
    filename: 'app.bundle.js',
    clean: true
  },
  devServer: {
    host: '127.0.0.1',
    port: 9000,
    allowedHosts: ['localhost'],
    static: {
      directory: rootDirectory
    },
    devMiddleware: {
      publicPath: '/bin/'
    },
    compress: true,
    hot: true
  },
  module: {
    rules: [
      {
        test: /\.html$/i,
        type: 'asset/source'
      },
      {
        test: /\.css$/i,
        use: ['style-loader', 'css-loader']
      }
    ]
  }
};
