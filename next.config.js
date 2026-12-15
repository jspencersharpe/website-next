module.exports = {
  async redirects() {
    return [
      {
        source: "/",
        destination: "https://sharpeforcouncil.com",
        permanent: false,
      },
    ];
  },
};
