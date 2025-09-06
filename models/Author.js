const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database'); // your Sequelize config

class Author extends Model {}

Author.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    userId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        unique: true,
        references: {
            model: 'users',
            key: 'id'
        },
        onDelete: 'CASCADE',
        onUpdate: 'CASCADE'
    },
    bio: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    profileImage: {
        type: DataTypes.STRING(255),
        allowNull: true
    },
    canPublish: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    canEditOwnPosts: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
    },
    canDeleteOwnPosts: {
        type: DataTypes.BOOLEAN,
        defaultValue: false
    },
    status: {
        type: DataTypes.ENUM('Active','Suspended'),
        defaultValue: 'Active'
    },
    lastLogin: {
        type: DataTypes.DATE,
        allowNull: true
    },
    createdAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    },
    updatedAt: {
        type: DataTypes.DATE,
        defaultValue: DataTypes.NOW
    }
}, {
    sequelize,
    modelName: 'Author',
    tableName: 'authors',
    timestamps: true
});

module.exports = { Author };
