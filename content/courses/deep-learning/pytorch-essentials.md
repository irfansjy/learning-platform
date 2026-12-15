## Why PyTorch?

**PyTorch** is the most widely used deep learning framework in research and industry, and most open models (including open-weight LLMs) are released for it. It gives you GPU-accelerated tensors, automatic differentiation and building blocks for neural networks.

```bash
uv add torch     # see pytorch.org for the right command for your GPU
```

## Tensors

Tensors are like NumPy arrays that can live on a GPU and track gradients.

```python
import torch

x = torch.tensor([[1.0, 2.0], [3.0, 4.0]])
x.shape, x.dtype            # (torch.Size([2, 2]), torch.float32)
x @ x.T                     # matrix multiplication
x.mean(dim=0)               # like NumPy's axis

device = "cuda" if torch.cuda.is_available() else "mps" if torch.backends.mps.is_available() else "cpu"
x = x.to(device)
```

## Autograd

Set `requires_grad=True` and PyTorch records operations so it can compute gradients:

```python
w = torch.tensor(2.0, requires_grad=True)
loss = (w * 3 - 12) ** 2
loss.backward()            # compute d(loss)/dw
print(w.grad)              # tensor(-36.)  = 2·(3w - 12)·3 at w = 2
```

That one call replaces the hand-written backward pass from the from-scratch lesson.

## Defining a model

```python
from torch import nn

class MLP(nn.Module):
    def __init__(self, in_features: int, hidden: int, out_features: int) -> None:
        super().__init__()
        self.net = nn.Sequential(
            nn.Linear(in_features, hidden),
            nn.ReLU(),
            nn.Dropout(0.1),
            nn.Linear(hidden, out_features),
        )

    def forward(self, x: torch.Tensor) -> torch.Tensor:
        return self.net(x)

model = MLP(4, 32, 3).to(device)
print(sum(p.numel() for p in model.parameters()))   # parameter count
```

`nn.Linear` holds a weight matrix and bias; `model.parameters()` yields everything the optimizer should update.

## Datasets and DataLoaders

```python
from torch.utils.data import DataLoader, TensorDataset

dataset = TensorDataset(torch.tensor(X_train, dtype=torch.float32),
                        torch.tensor(y_train, dtype=torch.long))
loader = DataLoader(dataset, batch_size=32, shuffle=True)

for xb, yb in loader:
    print(xb.shape, yb.shape)
    break
```

For your own data, subclass `torch.utils.data.Dataset` and implement `__len__` and `__getitem__`.

## Exercises

1. Recreate the XOR network in PyTorch with `nn.Sequential` and train it with `torch.optim.SGD`.
2. Verify autograd: compute the gradient of `sum(x²)` for a random vector `x` and compare with `2x`.
3. Write a custom `Dataset` that loads rows from a CSV and returns feature and label tensors.
