## Learning means minimizing error

Training a model means adjusting its parameters to reduce a **loss**: a number measuring how wrong its predictions are. To know which way to adjust each parameter, we need to know how the loss changes when that parameter changes. That is exactly what a **derivative** tells us.

## Derivatives as slopes

The derivative of `f(x)` at a point is the slope of the function there: how much `f` changes for a tiny change in `x`.

```python
def f(x: float) -> float:
    return (x - 3) ** 2     # minimum at x = 3

def numerical_derivative(f, x: float, h: float = 1e-5) -> float:
    return (f(x + h) - f(x - h)) / (2 * h)

numerical_derivative(f, 5.0)   # ~4.0  (positive: f increases if x increases)
numerical_derivative(f, 1.0)   # ~-4.0 (negative: f decreases if x increases)
numerical_derivative(f, 3.0)   # ~0.0  (flat: we are at the minimum)
```

Analytically, the derivative of `(x - 3)²` is `2(x - 3)`. A few rules cover most of what you need: the derivative of `x²` is `2x`, of a constant is 0, and the **chain rule** says the derivative of `f(g(x))` is `f'(g(x)) × g'(x)`. The chain rule is what backpropagation applies, layer by layer.

## Gradient descent

To minimize `f`, repeatedly step **against** the slope:

```python
x = 10.0
learning_rate = 0.1
for step in range(50):
    grad = 2 * (x - 3)
    x = x - learning_rate * grad
print(round(x, 4))   # ~3.0
```

- The **learning rate** controls step size. Too small: slow. Too large: overshoots and diverges. Try `learning_rate = 1.1` to see it explode.

## Gradients: many parameters at once

Models have many parameters (millions or billions). The **gradient** is the vector of partial derivatives, one per parameter, each saying how the loss changes as that parameter changes. It points in the direction of steepest increase, so we step the opposite way.

Fitting a line `y = w·x + b` to data by gradient descent:

```python
import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 100)
y = 3 * x + 2 + rng.normal(0, 1, 100)     # true w=3, b=2, plus noise

w, b, lr = 0.0, 0.0, 0.01
for epoch in range(2000):
    pred = w * x + b
    error = pred - y
    loss = (error ** 2).mean()              # mean squared error
    grad_w = 2 * (error * x).mean()
    grad_b = 2 * error.mean()
    w -= lr * grad_w
    b -= lr * grad_b

print(round(w, 2), round(b, 2))   # close to 3 and 2
```

This loop (predict, measure loss, compute gradients, update) is how every neural network, including large language models, is trained. Frameworks like PyTorch compute the gradients automatically, which you will use in the deep learning course.

## Exercises

1. Use gradient descent to find the minimum of `f(x) = x⁴ - 3x³ + 2`, starting from `x = 4`. Try several learning rates.
2. Modify the line-fitting code to print the loss every 200 epochs and confirm it decreases.
3. Add a third parameter to fit `y = a·x² + b·x + c` to quadratic data.
