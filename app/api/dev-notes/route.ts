// Takes an Alt+N dev note (@misterbeardy/dev-notes) and keeps it in .devnotes/.
// Development only: in a production build NODE_ENV is "production", the branch
// is dead and the package is never bundled; the handler itself also answers 404
// under NODE_ENV=production. allowUnknownRemote is safe ONLY because `npm run
// dev` binds loopback (`next dev -H 127.0.0.1`); never drop that flag.
export async function POST(request: Request) {
  if (process.env.NODE_ENV === 'development') {
    const { handleNoteRequest } = await import('@misterbeardy/dev-notes/node')
    return handleNoteRequest(request, { allowUnknownRemote: true })
  }
  return new Response('Not found.', { status: 404 })
}
