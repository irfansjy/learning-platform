## Using a model to grade a model

Many qualities cannot be checked with code: is the explanation accurate? Is it grounded in the sources? Is the tone encouraging? An **LLM-as-judge** uses a model with a rubric to grade outputs at scale.

## A good judge prompt

- Grade **one criterion at a time**, with a clear definition.
- Prefer **binary or small categorical** scores (pass/fail, or 1 to 3 with defined anchors) over 1 to 10 scales, which are inconsistent.
- Ask for a short **critique before the verdict**.
- Give the judge everything it needs: the input, the output, and the sources or reference answer.

```python
from typing import Literal
from pydantic import BaseModel
import anthropic

client = anthropic.Anthropic()
JUDGE_MODEL = "claude-opus-5-5"

class Verdict(BaseModel):
    critique: str
    grounded: Literal["pass", "fail"]

JUDGE_PROMPT = """You are grading whether an answer is grounded in the provided sources.

An answer PASSES if every factual claim in it is supported by the sources, or is clearly
marked as general knowledge beyond the sources. It FAILS if it contains any claim that
contradicts the sources or presents unsupported specifics as if they came from them.

<sources>
{sources}
</sources>

<answer>
{answer}
</answer>

Write a brief critique listing any unsupported claims, then give your verdict."""

def judge_groundedness(sources: str, answer: str) -> Verdict:
    response = client.messages.parse(
        model=JUDGE_MODEL,
        max_tokens=2048,
        messages=[{"role": "user", "content": JUDGE_PROMPT.format(sources=sources, answer=answer)}],
        output_format=Verdict,
    )
    return response.parsed_output
```

## Calibrate against humans

A judge is itself a model that can be wrong. Before trusting it:

1. Have a human grade 50 to 100 outputs on the same criterion.
2. Run the judge on the same outputs.
3. Measure agreement, and look specifically at false passes and false fails.
4. Refine the rubric where they disagree (often the human criteria were not written down precisely enough), and repeat.

Re-check calibration when you change the judge model or prompt.

## Known biases

- **Position bias** in pairwise comparisons (preferring the first or second answer): run both orders.
- **Length bias**: preferring longer answers. Make the rubric explicit about concision.
- **Self-preference**: favoring outputs written in its own style.
- **Leniency**: judges are often too generous without concrete failure definitions.

## Pairwise comparisons

To compare two prompt versions, show the judge both outputs for the same input and ask which better meets the criteria (in both orders). Pairwise judgments are often more reliable than absolute scores.

## Exercises

1. Write judges for groundedness and for "explains at a beginner level" for your tutor, with clear pass/fail definitions.
2. Grade 40 outputs yourself, run the judges, and compute agreement. Improve the rubric until agreement exceeds 85%.
3. Run a pairwise comparison between two prompt versions in both orders and report how often the verdict flips.
