## From linear models to neural networks

A linear model computes a weighted sum of its inputs. A **neural network** stacks many such computations in **layers**, with a nonlinear **activation function** between them. That nonlinearity lets the network represent curved, complex relationships that no single linear model can.

```text
input x --> [linear: W1·x + b1] --> ReLU --> [linear: W2·h + b2] --> output
```

- Each **layer** is a matrix multiplication plus a bias: exactly the matrix math from the math course.
- **ReLU** (`max(0, z)`) is the most common activation. Without activations, stacked linear layers collapse into one linear layer.
- The weights and biases are the **parameters** learned in training. GPT-class models have billions of them, but each layer is still this same idea.

## Building one in NumPy

Let's train a tiny network to learn XOR, a problem no linear model can solve:

```python
import numpy as np

rng = np.random.default_rng(0)
X = np.array([[0, 0], [0, 1], [1, 0], [1, 1]], dtype=float)
y = np.array([[0], [1], [1], [0]], dtype=float)

# parameters: 2 inputs -> 8 hidden units -> 1 output
W1 = rng.normal(0, 1, (2, 8)); b1 = np.zeros(8)
W2 = rng.normal(0, 1, (8, 1)); b2 = np.zeros(1)

def sigmoid(z):
    return 1 / (1 + np.exp(-z))

lr = 0.5
for step in range(5000):
    # forward pass
    z1 = X @ W1 + b1
    h = np.maximum(0, z1)            # ReLU
    z2 = h @ W2 + b2
    p = sigmoid(z2)                  # probability output

    loss = -np.mean(y * np.log(p + 1e-9) + (1 - y) * np.log(1 - p + 1e-9))   # binary cross-entropy

    # backward pass (chain rule, layer by layer)
    dz2 = (p - y) / len(X)
    dW2 = h.T @ dz2;  db2 = dz2.sum(axis=0)
    dh = dz2 @ W2.T
    dz1 = dh * (z1 > 0)              # derivative of ReLU
    dW1 = X.T @ dz1;  db1 = dz1.sum(axis=0)

    # gradient descent update
    W1 -= lr * dW1; b1 -= lr * db1
    W2 -= lr * dW2; b2 -= lr * db2

    if step % 1000 == 0:
        print(step, round(float(loss), 4))

print(np.round(p.ravel(), 3))   # close to [0, 1, 1, 0]
```

Read this code slowly. Every deep learning framework does exactly these steps, just automatically and on GPUs:

1. **Forward pass**: compute predictions.
2. **Loss**: measure error. Cross-entropy is the standard loss for classification, and it is the loss used to train language models on next-token prediction.
3. **Backward pass**: compute the gradient of the loss with respect to every parameter using the chain rule.
4. **Update**: nudge parameters against the gradient.

## Why depth helps

Each layer builds features out of the previous layer's features. In image models, early layers detect edges, middle layers detect shapes and later layers detect objects. In language models, layers progressively build up syntax, meaning and context. This learned **representation** is the key idea behind deep learning, and behind the embeddings you will use as an AI engineer.

## Exercises

1. Run the XOR network. Then try 2 hidden units instead of 8, and a learning rate of 5. What happens?
2. Replace ReLU with `tanh` (derivative: `1 - tanh(z)²`) and compare training speed.
3. Remove the hidden layer entirely (a logistic regression) and confirm it cannot learn XOR. Explain why in one paragraph.

## Further reading

- 3Blue1Brown, *Neural Networks* video series.
- Andrej Karpathy, *Neural Networks: Zero to Hero*.
