const express = require('express');
const router = express.Router();
const cadastroController = require('../controllers/cadastroController');

// Rotas CRUD
router.post('/criar', cadastroController.criarCadastro);
router.get('/listar', cadastroController.listarCadastros);
router.get('/estatisticas', cadastroController.obterEstatisticas);
router.get('/:id', cadastroController.obterCadastro);
router.put('/:id', cadastroController.atualizarCadastro);
router.delete('/:id', cadastroController.deletarCadastro);

module.exports = router;
