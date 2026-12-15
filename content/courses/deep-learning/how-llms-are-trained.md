## Stage 1: pretraining

A large language model starts as a transformer with random weights. During **pretraining** it learns to predict the next token on trillions of tokens of text and code from the web, books and other sources. The task is simple, but doing it well requires learning grammar, facts, reasoning patterns and coding conventions.

Pretraining is enormously expensive (thousands of GPUs for weeks or months) and done by only a handful of organizations. The result, a **base model**, continues text but does not reliably follow instructions or hold a conversation.

## Stage 2: post-training

Post-training turns a base model into a helpful assistant:

- **Supervised fine-tuning (SFT)**: train on example conversations showing the desired behavior: following instructions, using tools, refusing harmful requests.
- **Preference optimization**: show the model pairs of responses ranked by quality and train it toward the better ones. Methods include RLHF (reinforcement learning from human feedback, with a learned reward model) and direct methods such as DPO. Some labs also train with AI feedback guided by a written set of principles.
- **Reinforcement learning on verifiable tasks**: reward the model for correct answers to math problems, passing tests in coding tasks, or completing multi-step agentic tasks. This is a major driver of recent gains in reasoning and agentic ability.

**Reasoning models** are trained to produce an internal chain of thought before answering. Many APIs let you control how much the model thinks, trading cost and latency for quality.

## Why models behave the way they do

Understanding training explains everyday behavior you will see as an AI engineer:

- **Hallucination**: the model is trained to produce plausible continuations, not to verify facts. Grounding with retrieval and asking for citations helps.
- **Knowledge cutoff**: models know nothing after their training data ends unless you provide it in the context or through tools.
- **Sensitivity to prompts**: phrasing, examples and context steer which behaviors the model draws on.
- **Non-determinism**: outputs are sampled from probability distributions, so the same prompt can produce different answers.

## Fine-tuning as an AI engineer

You can further fine-tune open-weight models, and some providers offer fine-tuning for hosted models. Parameter-efficient methods like **LoRA** train small adapter matrices instead of all weights, making fine-tuning affordable on a single GPU.

In practice, most AI engineering problems are solved first with better prompts, retrieval and tools; fine-tuning is a later step for specific needs such as consistent style or format at scale, or a smaller, cheaper model for a narrow task. The evals and LLMOps course covers when it is worth it.

## Model choices

| Option                          | Pros                            | Cons                                                                                           |
| ------------------------------- | ------------------------------- | ---------------------------------------------------------------------------------------------- |
| Hosted frontier models via API  | Most capable, no infrastructure | Per-token cost, data leaves your infrastructure (check provider terms), dependency on a vendor |
| Open-weight models, self-hosted | Control, privacy, customizable  | You run GPUs, usually less capable at the top end                                              |
| Small models                    | Cheap and fast                  | Lower quality on complex tasks                                                                 |

Many production systems mix them: a capable model for hard steps and a smaller, faster one for simple classification or extraction.

## Exercises

1. Explain, as you would to a non-technical friend, why a chatbot might confidently state something false.
2. Compare a base model and an instruction-tuned version of the same open model (many are available on Hugging Face) on the same prompt. Describe the differences.
3. Read a recent model card or system card from a major lab and list the post-training methods it mentions.
