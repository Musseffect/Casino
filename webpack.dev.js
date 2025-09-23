const path=require('path');
const webpack = require('webpack');

module.exports = {
    entry:'./src/index.ts',
    devtool: "inline-source-map",
    output:
    {
        filename:'casino.js',
        path:path.resolve(__dirname,'dist')
    },
    plugins:
    [],
    resolve: {
        extensions: [".ts", ".tsx",'.js']
    },
    module: {
        rules: [
            {
                test: /\.ts(x?)$/,
                exclude: /node_modules/,
                use: [
                    {
                        loader: "ts-loader"
                    }
                ]
            } 
        ]
    },
};