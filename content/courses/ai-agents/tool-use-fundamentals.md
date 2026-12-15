## Letting the model act

On its own, a language model can only produce text. **Tool use** (also called function calling) lets it request that your code run a function, such as searching a database, calling an API, running code or sending a message, and then use the result. This turns a model from a text generator into a component that can look things up and take actions.

The key idea: **the model never runs anything itself.** It outputs a structured request ("call `get_course` with `slug='deep-learning'`"); your code decides whether and how to run it, and sends back the result.

## Defining a tool

A tool has a name, a description and a JSON schema for its input:

```python
tools = [
    {
        "name": "get_course",
        "description": (
            "Look up a course in the learning platform catalog by its slug. "
            "Returns the title, level, estimated hours, prerequisites and lesson titles. "
            "Use this when the student asks about what a course covers or requires."
        ),
        "input_schema": {
            "type": "object",
            "properties": {
                "slug": {"type": "string", "description": "Course slug, e.g. 'rag-and-retrieval'"},
            },
            "required": ["slug"],
            "additionalProperties": False,
        },
        "strict": True,     # guarantee the input matches the schema
    }
]
```

**Descriptions are prompts.** Say what the tool does, when to use it, what it returns, and any limits. Vague tool descriptions are the most common reason models pick the wrong tool or pass bad arguments.

## One round trip

```python
import json
from pathlib import Path

import anthropic

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"

def get_course(slug: str) -> dict:
    path = Path("content/courses") / slug / "course.json"
    if not path.is_file():
        return {"error": f"no course with slug {slug!r}"}
    course = json.loads(path.read_text(encoding="utf-8"))
    return {
        "title": course["title"],
        "level": course["level"],
        "estimatedHours": course["estimatedHours"],
        "prerequisites": course["prerequisites"],
        "lessons": [l["title"] for m in course["modules"] for l in m["lessons"]],
    }

messages = [{"role": "user", "content": "What do I need to know before starting the RAG course?"}]
response = client.messages.create(model=MODEL, max_tokens=2048, tools=tools, messages=messages)

if response.stop_reason == "tool_use":
    messages.append({"role": "assistant", "content": response.content})
    results = []
    for block in response.content:
        if block.type == "tool_use" and block.name == "get_course":
            output = get_course(**block.input)
            results.append({
                "type": "tool_result",
                "tool_use_id": block.id,
                "content": json.dumps(output),
            })
    messages.append({"role": "user", "content": results})
    response = client.messages.create(model=MODEL, max_tokens=2048, tools=tools, messages=messages)

print("".join(b.text for b in response.content if b.type == "text"))
```

The flow:

1. You send the question and the tool definitions.
2. The model replies with `stop_reason == "tool_use"` and one or more `tool_use` blocks.
3. You run the tools and send back `tool_result` blocks, matched by `tool_use_id`, in a single user message.
4. The model uses the results to answer (or calls more tools).

## Designing good tools

- **Few, well-designed tools** beat many overlapping ones.
- Return **concise, relevant** results; large raw dumps waste context.
- Return **helpful errors** the model can act on ("no course with slug 'rag'; valid slugs include rag-and-retrieval") using `is_error: true` on the tool result.
- Make tool inputs simple and hard to misuse; validate them in your code regardless.
- Prefer read-only tools until you have guardrails for actions (final lesson of this course).

## Exercises

1. Add a `search_lessons(query)` tool that searches lesson titles and returns matches, and let the model use both tools to answer "Which lessons cover Docker, and what course are they in?"
2. Make a tool fail (pass an invalid slug) and confirm the model recovers using your error message.
3. Rewrite a tool description three ways (vague, decent, excellent) and compare how reliably the model uses it on 10 questions.
