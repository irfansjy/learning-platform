## The integration problem

Every AI application wants to connect models to the same systems: GitHub, Slack, Google Drive, databases, internal APIs. Without a standard, every app writes its own integration for every system. The **Model Context Protocol (MCP)** is an open standard that solves this: write an MCP **server** for a system once, and any MCP-compatible **client** (chat apps, IDEs, coding agents, your own agent) can use it.

Think of it as a universal adapter between AI applications and tools or data.

## Concepts

- **Host / client**: the AI application (for example a desktop chat app or a coding agent) that connects to servers.
- **Server**: a program exposing capabilities over MCP. It can run locally (communicating over standard input/output) or remotely (over HTTP).
- **Tools**: functions the model can call, exactly like the tools in the previous lessons.
- **Resources**: data the application can read into context, such as files or records.
- **Prompts**: reusable prompt templates the server offers.

The protocol evolves through dated specification versions at [modelcontextprotocol.io](https://modelcontextprotocol.io). Check the current version and SDK documentation when you build.

## Building a server in Python

The official Python SDK makes a server a few lines of code:

```python
# course_server.py
import json
from pathlib import Path

from mcp.server.fastmcp import FastMCP

mcp = FastMCP("learning-platform")
CONTENT = Path("content/courses")

@mcp.tool()
def list_courses() -> list[dict]:
    """List all courses with slug, title and level."""
    out = []
    for path in sorted(CONTENT.glob("*/course.json")):
        c = json.loads(path.read_text(encoding="utf-8"))
        out.append({"slug": c["slug"], "title": c["title"], "level": c["level"]})
    return out

@mcp.tool()
def read_lesson(course_slug: str, lesson_slug: str) -> str:
    """Return the Markdown content of one lesson."""
    path = (CONTENT / course_slug / f"{lesson_slug}.md").resolve()
    if CONTENT.resolve() not in path.parents or not path.is_file():
        raise ValueError("lesson not found")
    return path.read_text(encoding="utf-8")

if __name__ == "__main__":
    mcp.run()        # stdio transport by default
```

Type hints and docstrings become the tool schemas and descriptions the model sees. Note the path check in `read_lesson`, which stops a model (or an attacker steering it) from reading files outside the content folder.

Add the server to an MCP-capable client's configuration, and the model can browse this curriculum. Use the **MCP Inspector** tool to test servers interactively.

## Using MCP servers in your own agent

Your agent can act as an MCP client: connect to servers, list their tools, convert them into the tool definitions your model API expects, and route tool calls back to the server. SDKs provide helpers for this, and some model APIs can connect to remote MCP servers directly.

## Security considerations

- An MCP server runs with whatever permissions you give it. Grant the minimum.
- Treat third-party servers like any dependency: review them and prefer trusted publishers.
- Tool descriptions and tool results are text the model reads, so a malicious server or a poisoned document can attempt **prompt injection**. Combine untrusted content with powerful tools carefully (final lesson).
- Remote servers should use proper authorization (the specification builds on OAuth).

## Exercises

1. Build the course server above, connect it to an MCP client, and ask questions about the curriculum.
2. Add a `search_lessons(query)` tool using the keyword or vector search from the RAG course.
3. Write a short threat model for your server: what could go wrong if the model were tricked, and how do your checks prevent it?
