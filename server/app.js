import express from 'express';
import { buildSchema, graphql } from 'graphql';
import { enrichedBooks, enrichedUsers } from './data.js';

const schema = buildSchema(`
  type User { id: ID!, name: String!, initials: String!, loans: [Loan!]! }
  type Book { id: ID!, title: String!, author: String!, isbn: String!, genre: String!, copies: Int!, color: String!, label: String!, borrowed: Int!, available: Int!, loans: [Loan!]! }
  type Loan { id: ID!, loanDate: String!, returnDate: String!, user: User, book: Book }
  type Query { users: [User!]! }
`);
export const app = express();
app.use(express.json());
app.get('/api/books', (req, res) => {
  const all = enrichedBooks();
  const genres = [...new Set(all.map(book => book.genre))].sort();
  const genre = typeof req.query.genre === 'string' ? req.query.genre : '';
  // El límite se aplica por género, también cuando se consultan todos.
  const counts = {};
  const result = all.filter(book => (!genre || book.genre === genre) && (counts[book.genre] = (counts[book.genre] || 0) + 1) <= 10);
  res.json({ books: result, genres });
});
app.post('/graphql', async (req, res) => {
  if (typeof req.body?.query !== 'string') return res.status(400).json({ errors: [{ message: 'Se requiere una consulta GraphQL.' }] });
  const result = await graphql({ schema, source: req.body.query, rootValue: { users: enrichedUsers }, variableValues: req.body.variables });
  res.status(result.errors ? 400 : 200).json(result);
});
