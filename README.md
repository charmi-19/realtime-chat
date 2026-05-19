# Realtime Chat

A real-time chat application with a developer-tool aesthetic. Built with React, Socket.IO, Redux Toolkit, JSON-RPC 2.0, and Three.js.

## Architecture

```
CLIENT (React + Redux + Three.js)         SERVER (Node.js + Express)
┌────────────────────────────────┐        ┌──────────────────────────────┐
│                                │        │                              │
│  Components ← Redux Store     │        │  Express App                 │
│       ↕            ↕           │        │       ↕                      │
│  Hooks (useChat, useSocket)   │ WS/RPC │  Socket.IO                   │
│       ↕                       │◄──────►│       ↕                      │
│  SocketService (JSON-RPC)     │        │  RPC Server (method router)  │
│                                │        │       ↕                      │
│  Three.js (AnimatedIcon)      │        │  ChatStore (in-memory)       │
└────────────────────────────────┘        └──────────────────────────────┘
```

## Tech Stack

| Layer | Technology | Purpose |
|-------|-----------|---------|
| Frontend | React 18, TypeScript, Vite | UI framework & build tool |
| Styling | Tailwind CSS | Dark theme, utility-first |
| State | Redux Toolkit | Predictable state management |
| 3D | Three.js | Animated icosahedron icon |
| Transport | Socket.IO | WebSocket with fallback |
| Protocol | JSON-RPC 2.0 | Structured client-server RPC |
| Backend | Node.js, Express | HTTP + WebSocket server |

## Features

- **Username entry** — Set your name before joining
- **Real-time messaging** — Bidirectional via Socket.IO + JSON-RPC
- **Online users sidebar** — Live presence tracking
- **Message history** — Last 50 messages loaded on join
- **System notifications** — Join/leave events
- **3D animated icon** — Three.js icosahedron with idle rotation and burst animation on message send
- **Connection status** — Live indicator (connected/connecting/disconnected)
- **Dark theme** — Developer-tool aesthetic with monospace accents

## Prerequisites

- Node.js >= 16.x
- npm >= 8.x

## Setup

```bash
# Clone the repo
git clone <repo-url>
cd realtime-chat

# Install all dependencies
npm run install:all
```

## Run (Development)

```bash
# Start both client and server concurrently
npm run dev
```

- Client: http://localhost:5173
- Server: http://localhost:3001

To test real-time features, open multiple browser tabs.

## JSON-RPC Methods

| Method | Params | Returns |
|--------|--------|---------|
| `setUsername` | `{ username: string }` | `{ userId, username }` |
| `sendMessage` | `{ text: string, userId: string }` | `{ messageId, timestamp }` |
| `getHistory` | `{ limit?: number }` | `Message[]` |

### Socket Events (Server → Client)

| Event | Payload | Trigger |
|-------|---------|---------|
| `message:new` | `Message` | New message broadcast |
| `user:joined` | `User` | User connected |
| `user:left` | `{ userId }` | User disconnected |
| `users:online` | `User[]` | Full list on connect |

## Project Structure

```
realtime-chat/
├── client/                  # React frontend (Vite)
│   └── src/
│       ├── components/      # UI components
│       ├── hooks/           # useSocket, useChat, useThreeIcon
│       ├── services/        # socketService (JSON-RPC client)
│       ├── store/           # Redux slices + selectors
│       └── types/           # TypeScript interfaces
├── server/                  # Node.js backend
│   └── src/
│       ├── rpc/             # JSON-RPC router + methods
│       ├── store/           # In-memory chat store
│       └── utils/           # Logger
└── shared/                  # Types shared between client & server
    └── types/
```

## Design Decisions

- **JSON-RPC 2.0 over Socket.IO** — Structured request/response with error codes, instead of raw events
- **In-memory store** — No database needed; messages are ephemeral by design
- **Redux Toolkit** — Predictable state with devtools support; slices keep concerns separated
- **Three.js icosahedron** — Geometric wireframe aesthetic matches the developer-tool theme
- **Vite proxy** — Dev server proxies `/socket.io` to avoid CORS in development

## Known Limitations

- Messages are stored in memory only — server restart clears history
- No authentication — usernames are not unique or verified
- No message persistence or pagination beyond the last 50 messages
- Single server instance — no horizontal scaling support
