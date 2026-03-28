export function notFound(req, res) {
  res.status(404).json({ message: 'Not found', code: 'NOT_FOUND' });
}
