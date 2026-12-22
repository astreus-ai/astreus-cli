![Astreus AI](assets/intro.webp)

# Astreus CLI

An interactive terminal chat for [Astreus AI](https://github.com/astreus-ai/astreus) agents. It runs an agent in the current directory, streams its answers, and gives it file tools that stay inside your working directory.

[![npm version](https://img.shields.io/npm/v/@astreus-ai/astreus-cli)](https://www.npmjs.com/package/@astreus-ai/astreus-cli)
[![npm downloads](https://img.shields.io/npm/dm/@astreus-ai/astreus-cli)](https://www.npmjs.com/package/@astreus-ai/astreus-cli)
[![Node.js version](https://img.shields.io/node/v/@astreus-ai/astreus-cli)](https://nodejs.org/)
[![License: MIT](https://img.shields.io/github/license/astreus-ai/astreus-cli)](LICENSE)
[![GitHub Discussions](https://img.shields.io/badge/discussions-GitHub-blue?logo=github)](https://github.com/astreus-ai/astreus-cli/discussions)

## Features

- **Streaming chat** in the terminal, built with [Ink](https://github.com/vadimdemedes/ink) on top of the [`@astreus-ai/astreus`](https://www.npmjs.com/package/@astreus-ai/astreus) framework.
- **Four providers**: OpenAI, Anthropic (Claude), Google Gemini and Ollama. Models come from the installed framework's model catalog, and you can switch them mid-session.
- **File tools**: the agent can read, write, edit, list, create, move, delete and search files. Every tool is limited to the working directory; files you attach from elsewhere are readable but never writable.
- **Attachments**: attach files, folders or images to the next message. Attaching a folder also makes it the working directory.
- **Sessions**: each chat is saved and can be resumed, switched or started fresh. The conversation is stored as a persisted graph with agent memory.
- **Tool call feedback**: tool calls and their results are shown as they run.
- **Per-user settings**: API keys and other settings are saved in your user config directory, never in the project you are working in.

## Requirements

- Node.js 22 or newer.
- An API key for OpenAI, Anthropic or Gemini, or a running [Ollama](https://ollama.com) server.

## Installation

```bash
npm install -g @astreus-ai/astreus-cli
```

Or run it once without installing:

```bash
npx @astreus-ai/astreus-cli
```

## Usage

Start the CLI from the directory you want the agent to work in:

```bash
astreus
```

`astreus --version` prints the version and `astreus --help` lists the options. Everything else happens inside the chat.

The CLI starts with OpenAI and `gpt-4o`. To start with another provider or model, set `ASTREUS_PROVIDER` (`openai`, `claude`, `gemini` or `ollama`) and, optionally, `ASTREUS_MODEL`:

```bash
ASTREUS_PROVIDER=claude ASTREUS_MODEL=claude-sonnet-5 astreus
```

The Claude provider has no default model, so choose one with `ASTREUS_MODEL` or `/model`. If a request fails because the API key is missing or rejected, the CLI asks for a key and saves it.

### Commands

| Command | Description |
|---------|-------------|
| `/model [name]` | Change the model, or pick one from a list |
| `/provider [name]` | Change the provider, or pick one from a list |
| `/sessions` | Manage chat sessions (alias `/session`) |
| `/new` | Start a new chat session |
| `/attach <path>` | Attach a file or folder (aliases `/add`, `/a`) |
| `/attachments` | Show current attachments |
| `/clear-attachments` | Clear all attachments (alias `/ca`) |
| `/pwd` | Show the working directory |
| `/tools` | Show the registered tools |
| `/graph` | Show the session graph state (alias `/status`) |
| `/settings` | Open the settings panel |
| `/clear` | Clear the chat history |
| `/help` | Show available commands |
| `/exit` | Exit the CLI (aliases `/quit`, `/q`) |

### Keyboard shortcuts

| Key | Action |
|-----|--------|
| `Esc` | Interrupt the current response |
| `Up` / `Down` | Browse input history, or move through command suggestions |
| `Tab` | Complete the selected command |
| `?` then `Enter` | Show or hide the shortcuts |
| `Ctrl+C` | Exit |

## Configuration

The CLI reads environment variables in this order, and a variable that is already set is never overwritten:

1. Your shell environment.
2. A `.env` file in the current directory.
3. The per-user settings file, `~/.config/astreus/.env` (or `$XDG_CONFIG_HOME/astreus/.env`), written with owner-only permissions by `/settings` and the API key prompt.

| Variable | Purpose |
|----------|---------|
| `OPENAI_API_KEY`, `OPENAI_BASE_URL` | OpenAI, or an OpenAI-compatible gateway |
| `ANTHROPIC_API_KEY`, `ANTHROPIC_BASE_URL` | Anthropic (Claude) |
| `GEMINI_API_KEY` | Google Gemini |
| `OLLAMA_BASE_URL` | Ollama server, for example `http://localhost:11434` |
| `ASTREUS_PROVIDER`, `ASTREUS_MODEL` | Provider and model to start with |
| `DB_URL` | Database for conversations and memory. Defaults to `astreus.db` in the per-user config directory. |
| `KNOWLEDGE_DB_URL` | PostgreSQL with pgvector, only for knowledge features |
| `ENCRYPTION_ENABLED`, `ENCRYPTION_MASTER_KEY`, `ENCRYPTION_ALGORITHM` | Field-level encryption of stored data |

Session files are stored in `~/.astreus/sessions`. See [`.env.example`](.env.example) for the full list of framework variables.

## Development

```bash
npm install
npm run build          # build dist/ with tsup
npm start              # run the built CLI
npm run dev            # rebuild on change
npm run format:check   # Prettier check (npm run format fixes it)
npm run lint           # ESLint
npm run typecheck      # tsc
npm test               # build the testable modules and run tests/*.test.mjs with node:test
```

`prepublishOnly` runs `format:check`, `lint`, `typecheck`, `test` and `build` before every publish. The tests run in a temporary home directory with throwaway credentials and a temporary SQLite database, so they never touch your real settings.

## Related projects

| Project | Description |
|---------|-------------|
| [astreus](https://github.com/astreus-ai/astreus) | The framework, published as [`@astreus-ai/astreus`](https://www.npmjs.com/package/@astreus-ai/astreus) |
| [create-astreus-agent](https://github.com/astreus-ai/create-astreus-agent) | Project scaffolder, published as [`@astreus-ai/create-astreus-agent`](https://www.npmjs.com/package/@astreus-ai/create-astreus-agent) |
| [examples](https://github.com/astreus-ai/examples) | Runnable example projects |

Documentation: [astreus.pzza.works/docs](https://astreus.pzza.works/docs)

## Community

- Questions and ideas: [GitHub Discussions](https://github.com/astreus-ai/astreus-cli/discussions)
- Bug reports and feature requests: [GitHub Issues](https://github.com/astreus-ai/astreus-cli/issues)

## Security

Please do not report security vulnerabilities in public issues. Report them privately through [GitHub private vulnerability reporting](https://github.com/astreus-ai/astreus-cli/security/advisories/new).

## Contributing

Contributions are welcome.

1. Fork the repository and create a branch from `main`.
2. Make your change, with tests where it makes sense.
3. Run the checks from [Development](#development).
4. Open a pull request that explains what changed and why.

## License

[MIT](LICENSE)
