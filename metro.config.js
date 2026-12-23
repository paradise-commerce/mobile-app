const { exec } = require('child_process');
const { getDefaultConfig } = require('expo/metro-config');

const config = getDefaultConfig(__dirname);

const originalEnhanceMiddleware = config.server?.enhanceMiddleware;

config.server = {
    ...config.server,
    enhanceMiddleware: (metroMiddleware, metroServer) => {
        const middleware = originalEnhanceMiddleware
            ? originalEnhanceMiddleware(metroMiddleware, metroServer)
            : metroMiddleware;

        return (req, res, next) => {
            if (req.url?.includes('platform=android')) {
                exec('adb reverse tcp:5095 tcp:5095', () => {});
            }

            return middleware(req, res, next);
        };
    },
};

module.exports = config;
