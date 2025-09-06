const { Model, DataTypes } = require('sequelize');
const { sequelize } = require('../config/database');

class Publication extends Model {}

Publication.init({
    id: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    authorId: {
        type: DataTypes.INTEGER,
        allowNull: false,
        references: {
            model: 'authors',
            key: 'id'
        },
        onUpdate: 'CASCADE',
        onDelete: 'CASCADE'
    },
    title: {
        type: DataTypes.STRING(255),
        allowNull: false,
        validate: {
            notEmpty: true,
            len: [2, 255]
        }
    },
    content: {
        type: DataTypes.TEXT,
        allowNull: false,
        validate: {
            notEmpty: true
        }
    },
    summary: {
        type: DataTypes.TEXT,
        allowNull: true
    },
    category: {
        type: DataTypes.STRING(100),
        allowNull: false,
        validate: {
            isIn: [['tutorial', 'article', 'guide', 'documentation', 'other']]
        }
    },
    tags: {
        type: DataTypes.ARRAY(DataTypes.STRING),
        defaultValue: []
    },
    status: {
        type: DataTypes.ENUM('draft', 'pending', 'published', 'rejected'),
        defaultValue: 'draft',
        allowNull: false
    },
    publishedAt: {
        type: DataTypes.DATE,
        allowNull: true
    },
    views: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },
    likes: {
        type: DataTypes.INTEGER,
        defaultValue: 0,
        validate: {
            min: 0
        }
    },
    metadata: {
        type: DataTypes.JSONB,
        defaultValue: {}
    }
}, {
    sequelize,
    modelName: 'Publication',
    tableName: 'publications',
    timestamps: true,
    paranoid: true, // Enables soft delete
    indexes: [
        {
            fields: ['authorId']
        },
        {
            fields: ['status']
        },
        {
            fields: ['category']
        },
        {
            fields: ['publishedAt']
        }
    ]
});

// Instance methods
Publication.prototype.publish = async function() {
    this.status = 'published';
    this.publishedAt = new Date();
    await this.save();
};

Publication.prototype.incrementViews = async function() {
    this.views += 1;
    await this.save();
};

// Static methods
Publication.findPublished = function() {
    return this.findAll({
        where: {
            status: 'published'
        },
        order: [['publishedAt', 'DESC']]
    });
};

// Define associations
const initAssociations = () => {
    const { Author, User, Comment } = require('./index');
    
    Publication.belongsTo(Author, {
        foreignKey: 'authorId',
        as: 'author'
    });

    Publication.hasMany(Comment, {
        foreignKey: 'publicationId',
        as: 'comments'
    });
};

module.exports = {
    Publication,
    initAssociations
};
