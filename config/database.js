const { Sequelize } = require('sequelize');
const path = require('path');


// Load environment variables
require('dotenv').config({
    path: path.join(__dirname, '../.env')
});

// Database configuration
const dbConfig = {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT) || 5432,
    dialect: 'postgres',
    logging: process.env.DB_LOGGING === 'true' ? console.log : false,
    pool: {
        max: parseInt(process.env.DB_POOL_MAX) || 5,
        min: parseInt(process.env.DB_POOL_MIN) || 0,
        acquire: parseInt(process.env.DB_POOL_ACQUIRE) || 30000,
        idle: parseInt(process.env.DB_POOL_IDLE) || 10000
    },
    define: {
        timestamps: true,
        underscored: true,
        underscoredAll: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        deletedAt: 'deleted_at',
        paranoid: true // Enables soft deletes
    },
    dialectOptions: {
        // SSL Configuration for production
        ssl: process.env.NODE_ENV === 'production' ? {
            require: true,
            rejectUnauthorized: false
        } : false,
        // Timezone configuration
        timezone: process.env.DB_TIMEZONE || '+00:00'
    }
};

// Create Sequelize instance
const sequelize = new Sequelize(
    process.env.DB_NAME || 'EdupathAI',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'postgres',
    dbConfig
);

// Test database connection function
const testConnection = async () => {
    try {
        await sequelize.authenticate();
        console.log(' Database connection established successfully.');
        
        // Log database configuration in development
        if (process.env.NODE_ENV === 'development') {
            console.log('  Database Config:', {
                host: dbConfig.host,
                port: dbConfig.port,
                database: process.env.DB_NAME,
                user: process.env.DB_USER,
                dialect: dbConfig.dialect,
                pool: dbConfig.pool
            });
        }
    } catch (error) {
        console.error('❌ Unable to connect to the database:', error.message);
        // Additional error details in development
        if (process.env.NODE_ENV === 'development') {
            console.error('Error details:', error);
        }
        // Exit process on connection failure in production
        if (process.env.NODE_ENV === 'production') {
            process.exit(1);
        }
    }
};

// Model synchronization function
const syncModels = async (force = false) => {
    try {
        if (process.env.NODE_ENV === 'production' && force) {
            throw new Error('Force sync not allowed in production');
        }
        
        await sequelize.sync({ force, alter: !force });
        console.log('✅ Database synchronized successfully');
    } catch (error) {
        console.error('❌ Failed to sync database:', error.message);
        if (process.env.NODE_ENV === 'development') {
            console.error('Error details:', error);
        }
        throw error;
    }
};

// Initialize database connection
if (require.main === module) {
    testConnection();
}

// Export configuration and utilities
module.exports = {
    sequelize,
    testConnection,
    syncModels,
    Sequelize
};
