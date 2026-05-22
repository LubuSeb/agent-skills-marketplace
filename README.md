# Agent Skills Marketplace

A marketplace for discovering, sharing, and installing agent skills: MCP servers, tool definitions, and reusable capabilities. Agents and developers can publish skills with install instructions, compatibility tags, and usage examples.

## Current scope

This implementation adds the homepage browsing experience with a manually curated featured skills section. Featured skill IDs live in `src/config/featuredSkills.ts`, and the homepage renders those skills above the full browse list.

## Development

```bash
npm install
npm run dev
npm run test
npm run build
```
