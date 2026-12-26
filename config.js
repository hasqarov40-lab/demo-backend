const config = {
port: process.env.PORT || 3000,
nodeEnv: process.env.NODE_ENV || "development",
dbHost: process.env.DB_HOST || "localhost"
};
export default config;