// Types for @misterbeardy/dev-notes, which ships plain JavaScript. Only the
// parts this app uses (its README, "Any page: Next.js and others").

declare module '@misterbeardy/dev-notes/widget' {
  export interface DevNotesWidget {
    unmount(): void
    open(): void
    close(): void
  }
  export function mount(options?: {
    endpoint?: string
    commit?: string | null
    button?: boolean
    shortcut?: boolean | ((event: KeyboardEvent) => boolean)
    headers?: Record<string, string>
    nonce?: string
    secretPaths?: string[]
    secretQueryPaths?: string[]
  }): DevNotesWidget
}

declare module '@misterbeardy/dev-notes/node' {
  export function handleNoteRequest(
    request: Request,
    options?: {
      allowUnknownRemote?: boolean
      remoteAddress?: string | ((request: Request) => string | Promise<string>)
      dir?: string
      forbidDirs?: string[]
    },
  ): Promise<Response>
}
