import express from 'express';
        import pg from 'pg';
        const { Pool } = pg;
        import cors from 'cors';
        import 'dotenv/config';

        // Import routes
        import userRoutes from './routes/userRoutes.js';
        import superAdminRoutes from './routes/superAdminRoutes.js';
        import adminRoutes from './routes/adminRoutes.js';
        import resourceCategoryRoutes from './routes/resourceCategoryRoutes.js';
        import toolRoutes from './routes/toolRoutes.js';
        import textLearningRoutes from './routes/textLearningRoutes.js';
        import programmingCodeRoutes from './routes/programmingCodeRoutes.js';
        import documentationRoutes from './routes/documentationRoutes.js';
        import scholarshipRoutes from  './routes/scholarshipRoutes.js';
        import memberRoutes from './routes/memberRoutes.js';
        import courseRoutes from './routes/courseRoutes.js';
        import courseMaterialRoutes from './routes/courseMaterialRoutes.js';
        import communityRoutes from './routes/communityRoutes.js';
        import communityCategoryRoutes from './routes/communityCategoryRoutes.js';
        import postRoutes from './routes/postRoutes.js';
        import commentRoutes from './routes/commentRoutes.js';
        import reactionRoutes from './routes/reactionRoutes.js';
        import reportRoutes from './routes/reportRoutes.js';
       
        const app = express();



        app.use(cors());
        app.use(express.json());

        // Mount routes
        app.use('/api/users', userRoutes);
        app.use('/api/superadmins', superAdminRoutes);
        app.use('/api/admins', adminRoutes);
        app.use('/api/categories', resourceCategoryRoutes);
        app.use('/api/tools', toolRoutes);
        app.use('/api/TextLearning', textLearningRoutes);
        app.use('/api/programming-code', programmingCodeRoutes);
        app.use('/api/documentations', documentationRoutes);
        app.use('/api/scholarships', scholarshipRoutes);
        app.use('/api/members', memberRoutes);
        app.use('/api/courses', courseRoutes);
        app.use('/api/course-materials', courseMaterialRoutes);
        app.use('/api/communities', communityRoutes);
        app.use('/api/community-categories', communityCategoryRoutes);
        app.use('/api/posts', postRoutes);
        app.use('/api/comments', commentRoutes);
        app.use('/api/reactions', reactionRoutes);
        app.use('/api/reports', reportRoutes);



        //  Connect PostgreSQL
        const pool = new Pool({
          connectionString: process.env.DATABASE_URL
        });

        pool.connect()
          .then(() => console.log('Connection Successfully'))
          .catch((err) => console.error('Connection Error:', err));


        const PORT = process.env.PORT || 3000;
        app.listen(PORT, () => console.log(` Server running on port ${PORT}`));


        // Error handling middleware
        app.use((err, req, res, next) => {
          console.error(' Error:', err);
          res.status(500).json({ message: 'Internal server error' });
        });