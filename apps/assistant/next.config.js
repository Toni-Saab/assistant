// apps/assistant/next.config.js
const { composePlugins, withNx } = require('@nx/next');

/**
 * @type {import('@nx/next/plugins/with-nx').WithNxOptions}
 **/
const nextConfig = {
    transpilePackages: [
        '@iauti/core-ui', 
        '@iauti/graphql-client',
        '@iauti/core-logic',
        '@iauti/theming'
    ],
    
    nx: {
        svgr: false,
    },
};

const plugins = [
    withNx,
];

module.exports = composePlugins(...plugins)(nextConfig);