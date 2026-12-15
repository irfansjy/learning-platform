## From one tool call to an agent

An **agent** is a model running in a loop: it decides what to do, calls tools, observes results, and repeats until the task is done. The model, not your code, chooses the sequence of steps.

```text
while not done:
    response = model(messages, tools)
    if response wants tools:
        run them, append results
    else:
        done
```

## A robust loop

```python
import json
import anthropic

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"
MAX_TURNS = 15

TOOL_FUNCTIONS = {
    "get_course": get_course,
    "search_lessons": search_lessons,
    "read_lesson": read_lesson,
}

def run_tool(name: str, args: dict) -> tuple[str, bool]:
    fn = TOOL_FUNCTIONS.get(name)
    if fn is None:
        return f"Unknown tool {name}", True
    try:
        return json.dumps(fn(**args)), False
    except Exception as exc:           # report failures back to the model instead of crashing
        return f"{type(exc).__name__}: {exc}", True

def run_agent(task: str) -> str:
    messages = [{"role": "user", "content": task}]
    for turn in range(MAX_TURNS):
        response = client.messages.create(
            model=MODEL, max_tokens=8192, system=SYSTEM, tools=tools, messages=messages,
        )
        messages.append({"role": "assistant", "content": response.content})

        if response.stop_reason == "end_turn":
            return "".join(b.text for b in response.content if b.type == "text")
        if response.stop_reason == "max_tokens":
            raise RuntimeError("response truncated; raise max_tokens")
        if response.stop_reason == "refusal":
            return "The request was declined."

        results = []
        for block in response.content:
            if block.type == "tool_use":
                output, is_error = run_tool(block.name, block.input)
                results.append({
                    "type": "tool_result",
                    "tool_use_id": block.id,
                    "content": output,
                    "is_error": is_error,
                })
        messages.append({"role": "user", "content": results})   # all results in one message
    raise RuntimeError("agent did not finish within the turn limit")
```

Essentials shown here:

- A **turn limit** (and, in production, a token or cost budget) so a confused agent cannot loop forever.
- **Errors returned to the model** rather than crashing, so it can adapt.
- Handling every **stop reason**.
- All tool results for a turn returned **together**, which lets the model call several tools in parallel.

SDKs also provide helpers (such as tool runners) that implement this loop for you, and some platforms host the whole agent loop and a sandbox for its tools. Write the loop yourself once so you understand what those abstractions do.

## Writing the agent's system prompt

Describe the goal, the environment and the tools, what "done" looks like, and how to behave when stuck:

```text
You help students plan their learning path on this platform.
Use the tools to look up real course and lesson data; never guess course contents.
When you have enough information, give a concise plan with links to lessons.
If a request is outside learning planning, say what you can help with instead.
```

## Observability for agents

Log every step: model output, tool calls, arguments, results, latency and tokens. Agent failures are usually understandable only by reading the full **trajectory**. Tracing tools render these as timelines.

## Exercises

1. Build a "learning path planner" agent with tools to search lessons, read a course outline and read a lesson, that produces a two-week study plan for a stated goal.
2. Add a token budget: stop and summarize progress if the run exceeds 100,000 tokens.
3. Log full trajectories to JSON files and read three of them. Where did the agent waste steps? Improve the tool descriptions or system prompt to fix it.
