## Your first API call

Examples in this track use Anthropic's Claude API with the official Python SDK. Other providers' APIs follow the same concepts (messages with roles, a system prompt, token limits, streaming, tool use), so the skills transfer.

```bash
uv add anthropic
```

Authenticate with an API key from the Claude Console, stored in an environment variable (never in code):

```bash
export ANTHROPIC_API_KEY="..."   # or put it in a .env file that Git ignores
```

```python
import anthropic

client = anthropic.Anthropic()   # reads credentials from the environment
MODEL = "claude-opus-5-5"

response = client.messages.create(
    model=MODEL,
    max_tokens=1024,
    messages=[{"role": "user", "content": "Explain recursion to a beginner in three sentences."}],
)

for block in response.content:
    if block.type == "text":
        print(block.text)

print(response.usage.input_tokens, response.usage.output_tokens)
print(response.stop_reason)   # "end_turn", "max_tokens", "tool_use", "refusal", ...
```

> **Note:** Model names change as new versions are released. Check the provider's documentation for current models and keep the model name in configuration so you can change it without a code change.

## The request

- `model`: which model to use.
- `max_tokens`: an upper limit on output length. If the response hits it, `stop_reason` is `"max_tokens"` and the text is cut off. Set it generously for long outputs.
- `messages`: the conversation, alternating `user` and `assistant` roles, starting with `user`.
- `system`: instructions that frame the whole conversation (role, rules, output style).

```python
response = client.messages.create(
    model=MODEL,
    max_tokens=1024,
    system="You are a patient tutor on a software engineering learning platform. "
           "Explain concepts with short examples. If you are not sure, say so.",
    messages=[
        {"role": "user", "content": "What is a foreign key?"},
        {"role": "assistant", "content": "A foreign key is a column that refers to the primary key of another table..."},
        {"role": "user", "content": "Why not just copy the data instead?"},
    ],
)
```

The second call includes the earlier turns because the API is stateless.

## Handling errors

Networks fail, rate limits hit and providers have outages. The SDK retries some errors automatically; handle the rest explicitly:

```python
try:
    response = client.messages.create(model=MODEL, max_tokens=1024, messages=messages)
except anthropic.RateLimitError:
    # back off, queue the request, or tell the user to try again shortly
    raise
except anthropic.APIStatusError as e:
    print("API error", e.status_code, e.message)
    raise
except anthropic.APIConnectionError:
    print("Network problem reaching the API")
    raise
```

Also check `stop_reason`: `"max_tokens"` means truncated output, and `"refusal"` means the model declined.

## Calling from a backend, not the browser

Never call a model API directly from frontend code with your API key: anyone could extract it. Call it from your backend, where you also enforce authentication, rate limits and cost budgets per user.

```python
# a minimal FastAPI endpoint
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class Question(BaseModel):
    text: str

@app.post("/explain")
def explain(q: Question) -> dict:
    response = client.messages.create(
        model=MODEL,
        max_tokens=1024,
        system="Explain programming concepts to beginners in under 150 words.",
        messages=[{"role": "user", "content": q.text}],
    )
    text = "".join(b.text for b in response.content if b.type == "text")
    return {"answer": text}
```

## Exercises

1. Make your first API call and print the token usage. Compute its cost using the provider's current pricing page.
2. Build a command-line chat loop that keeps conversation history and exits on "quit".
3. Wrap the call in the FastAPI endpoint above, add input length validation, and handle API errors with a friendly 503 response.
