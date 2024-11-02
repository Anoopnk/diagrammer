# Diagrammer

AI-assisted code completion that renders [Mermaid](https://mermaid.js.org/) diagrams.
Type a prompt or some code, send it to an LLM via [OpenRouter](https://openrouter.ai/),
and the Markdown response — including any Mermaid code blocks — is rendered live in the
preview pane.

## Tech stack

- [Next.js 14](https://nextjs.org/) (App Router)
- React 18 + TypeScript
- [Tailwind CSS](https://tailwindcss.com/) with [shadcn/ui](https://ui.shadcn.com/) primitives
- `react-markdown` + `remark-gfm` + `remark-mermaid` for Markdown and diagram rendering
- [OpenRouter](https://openrouter.ai/) for LLM access

## Prerequisites

- [Node.js](https://nodejs.org/) 18 or newer
- An [OpenRouter API key](https://openrouter.ai/keys)

## Setup

Install dependencies:

```bash
npm install
```

## Configuration

The app reads its OpenRouter API key from an environment variable. Copy the example
file and fill in your own key:

```bash
cp .env.example .env.local
```

Then edit `.env.local` and set your key:

```bash
NEXT_PUBLIC_OPENROUTER_API_KEY=sk-or-v1-your-key-here
```

Get a key from [openrouter.ai/keys](https://openrouter.ai/keys).

> **Note:** the key is prefixed with `NEXT_PUBLIC_` because the request is made from the
> browser (client-side), which means the key is exposed to anyone using the app. This is
> acceptable for a local or personal tool, but **do not** deploy this publicly with a key
> you care about. For a hosted deployment, proxy the request through a server route so the
> key stays on the backend.

## Run

Start the development server:

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Usage

1. Enter a prompt or some code in the left-hand textarea (for example, ask for a flowchart
   or sequence diagram).
2. Click **Submit**.
3. The model's Markdown response renders on the right. Any ` ```mermaid ` code blocks are
   rendered as diagrams.

## License

[MIT](./LICENSE)
