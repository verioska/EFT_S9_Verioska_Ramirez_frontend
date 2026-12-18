import React from 'react';
import { fireEvent, render, screen, waitFor, within } from '@testing-library/react';
import App from '../src/App';
import { getBooks, getUsers, formatDate } from '../src/api';

const books = [
  { id: 'b1', title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '123', genre: 'Novela', color: 'terracotta', label: 'CIEN AÑOS', available: 1, borrowed: 1, loans: [{ id: 'l1', user: { name: 'Camila Rojas' } }] },
  { id: 'b2', title: 'El principito', author: 'Antoine', isbn: '456', genre: 'Fantasía', color: 'blue', label: 'PRINCIPITO', available: 0, borrowed: 0, loans: [] }
];
const users = [{ id: 'u1', name: 'Camila Rojas', initials: 'CR', loans: [{ id: 'l1', loanDate: '2026-11-25', returnDate: '2026-12-25', book: { title: 'Cien años de soledad', author: 'Gabriel García Márquez', isbn: '123' } }] }, { id: 'u2', name: 'Sin préstamos', initials: 'SP', loans: [] }];
function mockFetch() {
  global.fetch = jest.fn((url) => Promise.resolve({ ok: true, json: async () => url.startsWith('/graphql') ? { data: { users } } : { books: url.includes('Fantas') ? [books[1]] : books, genres: ['Fantasía', 'Novela'] } }));
}
beforeEach(mockFetch);
afterEach(() => jest.restoreAllMocks());
test('muestra catálogo, disponibilidad, prestatarios y estadísticas', async () => {
  render(<App />);
  expect(await screen.findByText('Cien años de soledad')).toBeInTheDocument();
  expect(screen.getByText('Camila Rojas')).toBeInTheDocument();
  expect(screen.getByText('Sin préstamos actuales')).toBeInTheDocument();
  expect(screen.getByText('Sin copias')).toBeInTheDocument();
  expect(screen.getByText('lectores registrados')).toBeInTheDocument();
});
test('filtra por género y vuelve al catálogo desde el botón principal', async () => {
  render(<App />);
  await screen.findByText('Cien años de soledad');
  fireEvent.change(screen.getByLabelText('Filtrar por género'), { target: { value: 'Fantasía' } });
  await waitFor(() => expect(screen.queryByText('Cien años de soledad')).not.toBeInTheDocument());
  expect(await screen.findByText('El principito')).toBeInTheDocument();
  expect(global.fetch).toHaveBeenCalledWith('/api/books?genre=Fantas%C3%ADa');
  fireEvent.click(screen.getByRole('tab', { name: /Usuarios y préstamos/i }));
  fireEvent.click(screen.getByRole('button', { name: /Explorar catálogo/i }));
  expect(screen.getByRole('tab', { name: /Catálogo de libros/i })).toHaveAttribute('aria-selected', 'true');
});
test('muestra usuarios, datos del libro y fechas', async () => {
  render(<App />);
  await screen.findByText('Cien años de soledad');
  fireEvent.click(screen.getByRole('tab', { name: /Usuarios y préstamos/i }));
  const card = screen.getByText('Camila Rojas').closest('article');
  expect(within(card).getByText('Cien años de soledad')).toBeInTheDocument();
  expect(within(card).getByText(/ISBN 123/)).toBeInTheDocument();
  expect(within(card).getByText('25/11/2026')).toBeInTheDocument();
  expect(within(card).getByText('25/12/2026')).toBeInTheDocument();
  expect(screen.getByText('Sin préstamos actuales.')).toBeInTheDocument();
});
test('comunica errores independientes de ambos servicios', async () => {
  global.fetch = jest.fn().mockRejectedValue(new Error('offline'));
  render(<App />);
  expect(await screen.findByRole('alert')).toHaveTextContent('catálogo');
  fireEvent.click(screen.getByRole('tab', { name: /Usuarios y préstamos/i }));
  expect(await screen.findByRole('alert')).toHaveTextContent('préstamos');
});
test('maneja resultados vacíos', async () => {
  global.fetch = jest.fn(url => Promise.resolve({ ok: true, json: async () => url === '/graphql' ? { data: { users: [] } } : { books: [], genres: [] } }));
  render(<App />);
  expect(await screen.findByText('No hay libros para este género.')).toBeInTheDocument();
  fireEvent.click(screen.getByRole('tab', { name: /Usuarios y préstamos/i }));
  expect(await screen.findByText('No hay usuarios registrados.')).toBeInTheDocument();
});
test('servicios rechazan respuestas fallidas y errores GraphQL', async () => {
  global.fetch = jest.fn().mockResolvedValue({ ok: false });
  await expect(getBooks()).rejects.toThrow('catálogo');
  await expect(getUsers()).rejects.toThrow('préstamos');
  global.fetch.mockResolvedValue({ ok: true, json: async () => ({ errors: [{}] }) });
  await expect(getUsers()).rejects.toThrow('préstamos');
  expect(formatDate('2026-01-02')).toBe('02/01/2026');
});
