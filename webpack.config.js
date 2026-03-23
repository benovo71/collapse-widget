// webpack.config.js
const path = require("path");
const HtmlWebpackPlugin = require("html-webpack-plugin");
const MiniCssExtractPlugin = require("mini-css-extract-plugin");

module.exports = {
  entry: "./src/index.js",
  output: {
    filename: "bundle.[contenthash].js",
    path: path.resolve(__dirname, "dist"),
    clean: true,
    publicPath: "./", // ✅ Важно для относительных путей
  },

  // 🔑 ДОБАВЬТЕ ЭТОТ БЛОК:
  devServer: {
    static: {
      directory: path.join(__dirname, "dist"), // Папка, которую раздаёт сервер
    },
    compress: true,
    port: 8080,
    open: true, // Автоматически открывать браузер
    historyApiFallback: true, // Для SPA-роутинга (опционально)
  },

  plugins: [
    new HtmlWebpackPlugin({
      template: "./src/index.html", // ✅ Шаблон для генерации HTML
    }),
    new MiniCssExtractPlugin({
      filename: "styles.[contenthash].css",
    }),
  ],

  module: {
    rules: [
      {
        test: /\.scss$/,
        use: [MiniCssExtractPlugin.loader, "css-loader", "sass-loader"],
      },
      {
        test: /\.(png|jpg|gif|svg|webp)$/,
        type: "asset/resource",
      },
    ],
  },

  mode: process.env.NODE_ENV === "production" ? "production" : "development",
};
