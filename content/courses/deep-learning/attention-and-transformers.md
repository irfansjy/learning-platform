## The problem attention solves

To understand "The trophy did not fit in the suitcase because **it** was too big", a model must connect "it" to "trophy". Earlier sequence models (RNNs) read text one token at a time and struggled to carry information across long distances. **Attention** lets every token look directly at every other token and decide which ones matter.

## Self-attention in one paragraph

Each token's vector is projected into three vectors: a **query** ("what am I looking for?"), a **key** ("what do I contain?") and a **value** ("what do I pass on?"). The attention score between two tokens is the dot product of one's query with the other's key. Softmax turns the scores into weights, and each token's output is the weighted sum of all value vectors.

```python
import torch
import torch.nn.functional as F

def self_attention(x: torch.Tensor, Wq, Wk, Wv, causal: bool = True) -> torch.Tensor:
    # x: (seq_len, d_model)
    Q, K, V = x @ Wq, x @ Wk, x @ Wv
    scores = Q @ K.T / K.shape[-1] ** 0.5           # (seq_len, seq_len) similarity
    if causal:                                       # a token may not look at future tokens
        mask = torch.triu(torch.ones_like(scores, dtype=torch.bool), diagonal=1)
        scores = scores.masked_fill(mask, float("-inf"))
    weights = F.softmax(scores, dim=-1)
    return weights @ V

d = 16
x = torch.randn(5, d)                                # 5 tokens
out = self_attention(x, torch.randn(d, d), torch.randn(d, d), torch.randn(d, d))
print(out.shape)                                     # torch.Size([5, 16])
```

The **causal mask** is what makes a model generative: when predicting the next token, it can only use earlier tokens.

**Multi-head attention** runs several attention operations in parallel, each free to focus on different relationships (syntax, coreference, topic), then combines them.

## The transformer block

A transformer stacks identical blocks, each containing:

1. Multi-head self-attention
2. A feed-forward network applied to each token
3. Residual connections (add the input back to the output) and layer normalization, which make deep stacks trainable

```text
tokens -> embeddings + positional information
       -> [attention -> feed-forward] x N layers
       -> linear layer + softmax over the vocabulary -> next-token probabilities
```

Because attention has no built-in sense of order, **positional information** is added (modern models typically use rotary position embeddings).

## Why transformers won

- Attention connects distant tokens directly.
- Training is highly parallel on GPUs, unlike sequential RNNs, so models could scale to enormous datasets and parameter counts.
- The same architecture works for text, code, images, audio and combinations of them.

## Consequences for AI engineers

- **Context windows** are limited, and cost and latency grow with input length, so what you put in the prompt matters.
- Models generate **one token at a time**, which is why responses stream and why output tokens dominate latency.
- Models can attend to anything in their context, including instructions hidden in a retrieved document, which is the root of prompt injection.

## Exercises

1. Run the attention function above and print the `weights` matrix. Confirm the causal mask zeroes out the upper triangle.
2. Explain in your own words why attention cost grows quadratically with sequence length.
3. Work through Andrej Karpathy's "Let's build GPT" video and train a tiny character-level transformer.

## Further reading

- Vaswani et al., *Attention Is All You Need* (2017).
- Jay Alammar, *The Illustrated Transformer*.
