## Prompts are specifications

A prompt is a specification for a very capable colleague who knows nothing about your situation. Most bad outputs come from prompts that leave out context the writer took for granted. Good prompting is mostly **clear writing**.

## Principles

### Be explicit about the task, audience and goal

```text
Weak:   Summarize this lesson.

Strong: Summarize this lesson for a student who is about to take its quiz.
        Write 3 to 5 bullet points covering the concepts most likely to be tested.
        Use plain language and keep each bullet under 25 words.
```

Explain **why** as well as what. "Keep answers short because they are shown on a phone screen" lets the model generalize better than "be short".

### Give context and data, clearly separated

Use XML-style tags or clear headings to separate instructions from data:

```python
prompt = f"""Answer the student's question using only the lesson below.
If the lesson does not contain the answer, say "That isn't covered in this lesson."

<lesson>
{lesson_markdown}
</lesson>

<question>
{student_question}
</question>"""
```

### Show examples (few-shot)

Examples communicate format and judgment better than descriptions:

```text
Classify each student message as one of: content_question, bug_report, billing, other.

<examples>
Message: "The code in lesson 4 throws a KeyError"  -> bug_report
Message: "Why do we use a set here instead of a list?" -> content_question
Message: "I was charged twice this month" -> billing
</examples>
```

Make examples diverse, and include tricky edge cases.

### Specify the output format

Say exactly what you want back: length, structure, tone, what to include and exclude. For machine-readable output, use structured outputs (next lesson) rather than hoping the model writes valid JSON.

### Let the model think when the task is hard

For multi-step reasoning, models do better when they can work through the problem first. Many current models have built-in thinking you can enable or tune; otherwise, ask for reasoning before the final answer and put the answer in a separate tag you can extract.

### Give the model a way out

Tell it what to do when information is missing or the request is out of scope. This sharply reduces hallucination.

## System prompts

Put stable, global instructions in the **system prompt**: role, audience, rules, style, safety boundaries. Put the specific task and data in user messages. Keep the system prompt stable across requests; this also enables prompt caching.

## Iterating on prompts

Prompt engineering is empirical:

1. Write down what a good output looks like, ideally with test cases.
2. Write a first prompt.
3. Run it on 10 to 50 realistic inputs, including hard ones.
4. Read the outputs and categorize failures.
5. Change one thing, rerun, compare.

Without a set of test inputs, you are guessing. The evals course turns this into a proper regression suite. Keep prompts in version control like code.

## Common pitfalls

- Vague instructions ("make it better").
- Conflicting rules accumulated over time.
- Testing on one example and declaring success.
- Shouting with capital letters and "CRITICAL" everywhere: modern models follow calm, clear instructions well, and over-emphasis can make them over-apply a rule.
- Putting untrusted user content where it can be mistaken for instructions.

## Exercises

1. Write a prompt that generates three quiz questions with answers from a lesson's Markdown. Test it on three different lessons from this curriculum and refine it twice.
2. Build a classifier prompt for student support messages with four categories and few-shot examples. Measure its accuracy on 20 messages you write and label yourself.
3. Take a prompt that produces inconsistent output and fix it by specifying the format and adding two examples.
