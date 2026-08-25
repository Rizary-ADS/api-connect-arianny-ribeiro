const { users } = require('../data/users');

// GET - Listar todos os usuários
function getUsers(req, res) {
    res.status(200).json(users);
}

// POST - Cadastrar um novo usuário
function createUser(req, res) {
    const { nome, email } = req.body;

    if (!nome || !email) {
        return res.status(400).json({
            error: 'Nome e e-mail são obrigatórios'
        });
    }

    const newUser = {
        id: users.length + 1,
        nome: nome,
        email: email
    };

    users.push(newUser);

    res.status(201).json({
        data: newUser
    });
}

// GET - Buscar usuário por ID
function getUserById(req, res) {
    const id = Number(req.params.id);

    const user = users.find(user => user.id === id);

    if (!user) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    res.status(200).json(user);
}

// PUT - Atualizar usuário
function updateUser(req, res) {
    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    const { nome, email } = req.body;

    users[index] = {
        id: id,
        nome: nome,
        email: email
    };

    res.status(200).json(users[index]);
}

// DELETE - Remover usuário
function deleteUser(req, res) {
    const id = Number(req.params.id);

    const index = users.findIndex(user => user.id === id);

    if (index === -1) {
        return res.status(404).json({
            mensagem: 'Usuário não encontrado'
        });
    }

    users.splice(index, 1);

    res.status(200).json({
        mensagem: 'Usuário removido com sucesso'
    });
}

module.exports = {
    getUsers,
    createUser,
    getUserById,
    updateUser,
    deleteUser
};