export async function getBooks(genre = '') {
  const response = await fetch(`/api/books${genre ? `?genre=${encodeURIComponent(genre)}` : ''}`);
  if (!response.ok) throw new Error('No fue posible cargar el catálogo.');
  return response.json();
}
export async function getUsers() {
  const response = await fetch('/graphql', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ query: `query { users { id name initials loans { id loanDate returnDate book { id title author isbn } } } }` }) });
  if (!response.ok) throw new Error('No fue posible cargar los préstamos.');
  const result = await response.json();
  if (result.errors || !result.data) throw new Error('No fue posible cargar los préstamos.');
  return result.data.users;
}
export function formatDate(value) {
  const [year, month, day] = value.split('-');
  return `${day}/${month}/${year}`;
}
