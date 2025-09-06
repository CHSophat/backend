import express from 'express';
import courseMaterialController  from "../controllers/communityController.js";

// CRUD Endpoints
router.post('/',courseMaterialController.createCourseMaterial);        // Create
router.get('/', courseMaterialController.getAllCourseMaterials);         // Read all
router.get('/:id', courseMaterialController.getCourseMaterialById);     // Read one
router.put('/:id', courseMaterialController.updateCourseMaterial);      // Update
router.delete('/:id', courseMaterialController.deleteCourseMaterial);   // Delete

module.exports = router;
