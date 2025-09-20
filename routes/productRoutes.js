const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.get('/', productController.getAll);
router.get('/new', productController.newForm);
router.post('/new', productController.create);
router.get('/edit/:id', productController.editForm);
router.post('/edit/:id', productController.update);
router.get('/delete/:id', productController.delete);

module.exports = router;
