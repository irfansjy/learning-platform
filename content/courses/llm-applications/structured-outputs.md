## Why structure?

When your code consumes model output (to store it in a database, render UI, or call a function), you need data in a guaranteed shape, not prose. Parsing free text with regular expressions is fragile. **Structured outputs** constrain the model to produce JSON matching a schema you provide.

## Structured outputs with Pydantic

```python
import anthropic
from pydantic import BaseModel, Field

client = anthropic.Anthropic()
MODEL = "claude-opus-5-5"

class QuizQuestion(BaseModel):
    question: str
    options: list[str] = Field(description="Exactly four answer options")
    correct_index: int = Field(description="Index of the correct option, 0-3")
    explanation: str

class Quiz(BaseModel):
    lesson_title: str
    questions: list[QuizQuestion]

lesson = open("content/courses/databases-and-sql/transactions.md", encoding="utf-8").read()

response = client.messages.parse(
    model=MODEL,
    max_tokens=4096,
    messages=[{
        "role": "user",
        "content": f"Write a 3-question multiple-choice quiz for this lesson.\n\n<lesson>\n{lesson}\n</lesson>",
    }],
    output_format=Quiz,
)

quiz = response.parsed_output        # a validated Quiz instance
for q in quiz.questions:
    print(q.question, q.options[q.correct_index])
```

The SDK converts the Pydantic model to a JSON schema, the API constrains generation to it, and the result is parsed back into your class.

## Schema design tips

- Use `Field(description=...)` to explain each field; descriptions are part of the prompt.
- Prefer enums (`Literal["bug", "question", "billing"]`) to free text for categories.
- Add a way to express uncertainty or absence: an optional field, or a `"none"` category.
- Keep schemas as flat and small as the task allows.
- If you need reasoning, add a `reasoning` field **before** the answer fields so the model reasons first.

## Validate business rules too

A schema guarantees shape, not truth. Validate semantics in code:

```python
for q in quiz.questions:
    if len(q.options) != 4 or not 0 <= q.correct_index < 4:
        raise ValueError("invalid question")
```

For critical outputs, a second check (code, a retrieval lookup, or another model call) catches factual errors.

## Extraction use cases

Structured outputs turn unstructured text into data: extracting fields from documents, classifying tickets, tagging content, turning a free-form course request into a database record. This is one of the most common and valuable LLM tasks in industry.

## Exercises

1. Build the quiz generator above and run it on five lessons. Check the answers manually: how many were correct?
2. Extract `{name, email, track_interest, experience_level}` from 10 free-text signup messages you write, including some with missing information.
3. Add a `confidence: Literal["high", "medium", "low"]` field and route low-confidence extractions to a human review list.
