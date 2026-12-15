## The dataset is the eval

An eval is only as good as its inputs. A good eval set:

- **Represents real usage**: the kinds of inputs users actually send, in realistic proportions.
- **Covers the hard cases**: edge cases, ambiguous requests, adversarial inputs, and the failure categories from error analysis.
- **Has expectations** for each case: a reference answer, key facts, an expected label, or criteria to judge.
- **Is versioned** with the code, and grows over time.

## Sourcing cases

1. **Production logs** (best): sample real requests, with user consent and privacy safeguards.
2. **Failures and bug reports**: every confirmed failure becomes a test case.
3. **Experts**: people who know the domain write realistic and tricky cases.
4. **Synthetic generation**: use an LLM to generate varied inputs along dimensions you define (topic, difficulty, user persona, phrasing). Review them; synthetic data tends to be cleaner and more uniform than reality.

Start small. Twenty to fifty well-chosen cases are far more useful than none, and enough to catch large regressions.

## A simple format

```json
{"id": "rag-001", "input": "What does git revert do?", "expected_lessons": ["developer-tools/git-fundamentals"], "must_include": ["new commit", "undo"], "tags": ["git", "factual"]}
{"id": "rag-002", "input": "How do I bake sourdough?", "expected_behavior": "declines: out of scope", "tags": ["out-of-scope"]}
```

Store it as JSONL in your repository. Tags let you report scores per category.

## A minimal eval runner

```python
import json
from dataclasses import dataclass

@dataclass
class Result:
    case_id: str
    passed: bool
    notes: str

def check(case: dict, output: str) -> Result:
    text = output.lower()
    if "expected_behavior" in case and case["expected_behavior"].startswith("declines"):
        ok = "not covered" in text or "can't help" in text or "outside" in text
        return Result(case["id"], ok, "should decline")
    missing = [p for p in case.get("must_include", []) if p.lower() not in text]
    return Result(case["id"], not missing, f"missing: {missing}" if missing else "")

def run_eval(path: str, system_under_test) -> None:
    cases = [json.loads(line) for line in open(path, encoding="utf-8")]
    results = [check(c, system_under_test(c["input"])) for c in cases]
    passed = sum(r.passed for r in results)
    print(f"{passed}/{len(results)} passed ({passed / len(results):.0%})")
    for r in results:
        if not r.passed:
            print(" FAIL", r.case_id, r.notes)
```

Real projects add concurrency, caching of outputs, per-tag breakdowns, cost and latency tracking, and LLM judges for subjective criteria. Eval frameworks and platforms provide these, but a script like this is a perfectly good start.

## Reading results honestly

- With small eval sets, small score changes are often **noise** (see the statistics lesson in the math course). Look at which cases changed, not only the total.
- Run nondeterministic systems more than once per case when deciding close calls.
- Keep a **held-out** portion you do not iterate against, to avoid overfitting your prompts to the eval.

## Exercises

1. Build a 40-case eval set for your RAG tutor, with tags, including 8 out-of-scope and 5 adversarial cases.
2. Implement the runner and add per-tag pass rates and average latency.
3. Make one prompt change, run the eval before and after, and write a short report on which cases changed and why.
