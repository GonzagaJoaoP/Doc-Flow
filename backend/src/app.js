const express = require('express');

const app = express();

const documents = [
  {
    id: 1,
    nome: 'Contrato.pdf',
    categoria: 'Jurídico'
  },
  {
    id: 2,
    nome: 'Imposto2026.pdf',
    categoria: 'Financeiro'
  }
];

app.get('/', (req, res) => {
  res.send('Doc Flow Backend funcionando 🚀');
});

app.get('/documents', (req, res) => {
  res.json(documents);
});

module.exports = app;