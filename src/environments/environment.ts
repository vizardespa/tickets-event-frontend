export const environment = {
  production: false,
  apiBaseUrl: 'http://localhost:8080',
  metaPixel: {
    // Off locally so dev traffic never reaches the pixel. Set to `true` to test it on localhost.
    enabled: false,
    pixelId: '1660341775819326',
  },
};
