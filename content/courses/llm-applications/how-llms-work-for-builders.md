## The mental model you need

You do not need to train models to build excellent LLM applications, but you do need an accurate picture of what you are calling. Here it is in six facts.

### 1. Text in, text out, one token at a time

A model receives a sequence of **tokens** and generates a continuation one token at a time, each chosen from a probability distribution over its vocabulary. Responses can be **streamed** as tokens are produced. Output tokens are generated sequentially, so long outputs are slow; input tokens are processed in parallel, so long inputs are comparatively fast but not free.

A rough rule for English: one token is about three quarters of a word. Code and many non-English languages use more tokens per word.

### 2. The context window is the model's whole world

Everything the model knows about your task must be in the **context window**: system prompt, conversation history, retrieved documents, tool results. Modern models accept hundreds of thousands to a million tokens, but more context means more cost and latency, and irrelevant context can distract the model. Deciding what goes into the context is the core design problem in AI engineering, often called **context engineering**.

### 3. Models are stateless

The API remembers nothing between calls. To hold a conversation, your application sends the relevant history with every request. "Memory" in AI products is something you build.

### 4. Output is probabilistic

The same prompt can produce different responses. Design for variability: validate outputs, use structured formats, and evaluate on many examples rather than one.

### 5. Models have a knowledge cutoff and can be wrong

Models know nothing after their training data ends and can **hallucinate**: produce fluent, confident, false statements. Provide facts in the context (retrieval) and ask the model to cite them; give it tools to look things up or compute.

### 6. Capability, cost and speed trade off

Providers offer model families from large and most capable to small and fast. Some models can "think" before answering, with a setting to control how much. Pick the cheapest configuration that meets your quality bar, which you determine with evals.

## Anatomy of an LLM feature

```text
user input
   -> your code builds the context (instructions, examples, retrieved data, history)
   -> model call (with tools, output format, limits)
   -> your code validates and post-processes the output
   -> response to user, plus logging for evaluation
```

The model is one component. Most of the engineering, and most of the reliability, is in the code around it.

## What AI engineers actually do

- Design prompts and context, and iterate on them with evals.
- Integrate models into products through APIs, with streaming, error handling and fallbacks.
- Build retrieval systems (RAG) that ground answers in company data.
- Give models tools and build agents that take actions.
- Measure quality, cost and latency, and monitor production behavior.
- Guard against misuse, prompt injection and data leaks.

The rest of this track covers each of these.

## Exercises

1. Use a tokenizer tool to count tokens in a paragraph of English, the same paragraph translated into another language, and 20 lines of Python.
2. Ask a chatbot the same open-ended question three times in new conversations and note how the answers differ.
3. Ask a chatbot about an event from last week. How does it respond? What would your application need to provide for it to answer correctly?
