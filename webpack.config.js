const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    path: path.resolve(__dirname, "dist"),
    // Хеширование имен JS-файлов
    filename: "js/[name].[contenthash].js",
    clean: true,
  },
  devServer: {
    static: "./dist",
    port: 3000,
    hot: true,
  },
  optimization: {
    // Оптимизация внешних библиотек (вынос node_modules в отдельный vendor-чанк)
    splitChunks: {
      chunks: "all",
    },
  },
  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html",
    }),
    new MiniCssExtractPlugin({
      // Хеширование имен CSS-файлов
      filename: "css/[name].[contenthash].css",
    }),
  ],
  module: {
    rules: [
      // Интеграция CSS
      {
        test: /\.css$/i,
        use: [MiniCssExtractPlugin.loader, "css-loader"],
      },
      // Работа с изображениями
      {
        test: /\.(png|svg|jpg|jpeg|gif|webp)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/images/[name].[contenthash][ext]",
        },
      },
      // Поддержка локальных шрифтов
      {
        test: /\.(woff|woff2|eot|ttf|otf)$/i,
        type: "asset/resource",
        generator: {
          filename: "assets/fonts/[name].[contenthash][ext]",
        },
      },
    ],
  },
};
