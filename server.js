import { fastify } from 'fastify';

const server = fastify();

server.get('/', (req, res)=>{
return 'Home - Cadastro de usuarios';
});

server.get('/users', (req, res)=>{
    // const nome = req.query.nome;
    // const email = req.query.email;
    // const telefone = req.query.telefone;
    const { nome, email, telefone } = req.query;
return `Listagem de usuarios filtro nome: ${nome} email: ${email} telefone: ${telefone}`;
});


server.post('/users', (req, res)=>{
    const { nome, email, telefone } = req.body;

return `usuario ${nome} com email ${email} e telefone ${telefone} cadastrado com sucesso`;
});

server.put('/users/:id', (req, res)=>{
const { id } = req.params.id;
return `usuario id ${id} atualizado com sucesso`;
});

server.delete('/users/:id', (req, res)=>{
const { id } = req.params.id;
return `usuario id ${id} excluido com sucesso`;
});

server.get('/users/:id/pedido/:pedidoId', (req, res)=>{
    // const userId = req.params.userId/
    //const pedidoId = req.params.pedidoId;
const {userId, pedidoId} = req.params;
return `usuario id: ${userId} fez pedido de id: ${pedidoId}`;
});

server.listen({ port: 3000 }, (err, address) => {
    if (err) {
        console.error(err);
    }
    console.log(`Servidor rodando em ${address}`);
});