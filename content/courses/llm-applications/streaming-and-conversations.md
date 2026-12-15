## Streaming

Generating a long answer can take many seconds. **Streaming** sends tokens as they are produced, so users see the response start almost immediately. Every chat interface does this.

```python
import anthropic

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"

with client.messages.stream(
    model=MODEL,
    max_tokens=4096,
    messages=[{"role": "user", "content": "Explain how a hash map works, with a Python example."}],
) as stream:
    for text in stream.text_stream:
        print(text, end="", flush=True)
    final = stream.get_final_message()     # full message with usage and stop_reason

print("\n", final.usage.output_tokens)
```

Streaming also avoids HTTP timeouts on long generations, so use it whenever outputs may be long.

## Streaming to a browser

Your backend receives the stream from the model API and forwards it to the browser, commonly with **server-sent events (SSE)**:

```python
import json

from fastapi import FastAPI
from fastapi.responses import StreamingResponse
from pydantic import BaseModel

app = FastAPI()

class ChatRequest(BaseModel):
    messages: list[dict]

@app.post("/chat")
def chat(req: ChatRequest):
    def events():
        with client.messages.stream(model=MODEL, max_tokens=4096, messages=req.messages) as stream:
            for text in stream.text_stream:
                yield f"data: {json.dumps({'text': text})}\n\n"
        yield "data: [DONE]\n\n"
    return StreamingResponse(events(), media_type="text/event-stream")
```

On the frontend, read the response body incrementally with `fetch` and append text as it arrives. Handle errors mid-stream, and let users stop generation (abort the request, and stop the upstream call).

## Conversation state

The API is stateless, so your application stores conversations and decides what to send each time.

```text
conversations(id, user_id, created_at, title)
messages(id, conversation_id, role, content, created_at, input_tokens, output_tokens)
```

Each turn: load the history, append the new user message, call the model, store the assistant reply.

## Managing long conversations

History grows until it is slow, expensive or exceeds the context window. Strategies:

- **Truncate**: keep only the last N turns (simple; loses early context).
- **Summarize**: replace older turns with a running summary.
- **Retrieve**: store past messages and fetch only the relevant ones (memory via search).
- **Provider features**: some APIs offer server-side compaction of long histories.

Always keep the system prompt and the most recent turns intact.

## Exercises

1. Build a streaming CLI chat that shows tokens as they arrive and prints token usage after each turn.
2. Build the SSE endpoint and a small React page that renders the streamed answer, with a Stop button.
3. Implement summarization: when history exceeds a token threshold, summarize the oldest half into one message and continue the conversation.
