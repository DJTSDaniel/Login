const path = require('path');
const HtmlWebpackPlugin = require('html-webpack-plugin');
const CopyWebpackPlugin = require('copy-webpack-plugin');

module.exports = {
    mode: "development",
    entry: "./index.js",
    output: {
        filename: "main.js",
        path: path.resolve(__dirname, 'dist'),
        clean: true,
        publicPath: '/'
    },
    resolve: {
        extensions: ['.js', '.jsx']
    },   
    plugins: [
        new HtmlWebpackPlugin({
            template: './public/index.html',
            filename: 'index.html',
            favicon: './public/favicon.png'
        }),
        new CopyWebpackPlugin({
            patterns: [
                { from: 'public/fondoLogin.jpg', to: 'fondoLogin.jpg' },
                //{ from: 'public/assets', to: 'assets' }
                {from: 'public/Error.png', to: 'Error.png' },
                {from: 'public/acierto.png', to: 'acierto.png' }
            ]
        })
    ],    
    module: {
        rules: [
            {
                test: /\.(js|jsx)$/,
                exclude: /node_modules/,
                use: {
                    loader: "babel-loader"
                }
            },
            {
                test: /\.css$/,
                use: ["style-loader", "css-loader"]
            },
            {
                test: /\.(png|jpg|jpeg|gif|svg)$/,
                type: 'asset/resource',
                generator: {
                    filename: 'images/[name][ext]'
                }
            }
        ]
    },    
    devServer: {
        static: {
            directory: path.join(__dirname, 'dist'), 
        },
        port: 8080,
        open: true,
        hot: true,
        historyApiFallback: true,
        client: {
            overlay: {
                errors: true,
                warnings: false,
            },
        }
    }
};