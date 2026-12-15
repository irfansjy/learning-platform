## Not everything should be an agent

Agents are flexible but slower, more expensive and less predictable than fixed code paths. A useful distinction:

- **Workflows**: your code defines the steps; the model fills in specific parts.
- **Agents**: the model decides the steps dynamically.

Start with the simplest thing that works: a single model call, then a workflow, and an agent only when the task genuinely needs open-ended decisions (for example, the number and order of steps cannot be known in advance) and the value justifies the cost.

## Workflow patterns

### Prompt chaining

Break a task into fixed sequential steps, with checks in between:

```text
lesson markdown -> [generate quiz] -> [code check: 4 options each] -> [review quiz for errors] -> publish
```

### Routing

Classify the input, then send it to a specialized prompt or model:

```python
category = classify(message)          # cheap, fast model call with structured output
handler = {"content_question": tutor, "bug_report": bug_triage, "billing": billing_handoff}[category]
return handler(message)
```

### Parallelization

Run independent calls at the same time, either on different subtasks (review a pull request for security, performance and style separately) or the same task several times and vote.

### Orchestrator-workers

A central model breaks a task into subtasks and delegates them to worker calls (possibly sub-agents with their own context), then combines the results. Useful when subtasks are not known in advance, such as researching several topics.

### Evaluator-optimizer

One call produces a draft; another evaluates it against criteria and gives feedback; repeat until it passes or a limit is reached. Works well when quality criteria are clear, such as "this code passes the tests" or "this summary mentions every key point".

## When to use an agent

Good fits:

- Coding tasks: explore a repository, edit files, run tests, iterate.
- Research across many sources.
- Operations tasks with many possible paths (triaging an incident using logs and dashboards).

Signals you want a workflow instead: the steps are known, latency matters, or mistakes are costly and hard to detect.

## Designing for agents

- Invest in **tools and their descriptions**; they are the agent's interface to the world.
- Give the agent a way to **verify its work** (run tests, check results) and tell it to use it.
- Keep humans in the loop for consequential actions.
- **Measure**: agent quality varies; evaluate on realistic tasks, not demos.

## Exercises

1. Implement the routing pattern for student support messages with three handlers.
2. Implement evaluator-optimizer for writing lesson summaries, with a rubric and a maximum of three iterations. Log how many iterations each summary needs.
3. Take a task you would have built as an agent and redesign it as a workflow. Compare cost, latency and reliability on 10 inputs.
