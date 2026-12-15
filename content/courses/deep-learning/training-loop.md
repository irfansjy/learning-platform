## The standard training loop

Every PyTorch project has a loop like this. Learn it by heart.

```python
import torch
from torch import nn
from torch.utils.data import DataLoader
from torchvision import datasets, transforms

device = "cuda" if torch.cuda.is_available() else "cpu"

transform = transforms.ToTensor()
train_ds = datasets.FashionMNIST("data", train=True, download=True, transform=transform)
val_ds = datasets.FashionMNIST("data", train=False, download=True, transform=transform)
train_dl = DataLoader(train_ds, batch_size=128, shuffle=True)
val_dl = DataLoader(val_ds, batch_size=512)

model = nn.Sequential(
    nn.Flatten(),
    nn.Linear(28 * 28, 256), nn.ReLU(), nn.Dropout(0.2),
    nn.Linear(256, 10),
).to(device)

loss_fn = nn.CrossEntropyLoss()
optimizer = torch.optim.AdamW(model.parameters(), lr=1e-3, weight_decay=1e-4)

def evaluate() -> tuple[float, float]:
    model.eval()
    total_loss, correct, n = 0.0, 0, 0
    with torch.no_grad():                         # no gradients needed for evaluation
        for xb, yb in val_dl:
            xb, yb = xb.to(device), yb.to(device)
            logits = model(xb)
            total_loss += loss_fn(logits, yb).item() * len(xb)
            correct += (logits.argmax(dim=1) == yb).sum().item()
            n += len(xb)
    return total_loss / n, correct / n

best_val = float("inf")
for epoch in range(10):
    model.train()                                 # enables dropout
    for xb, yb in train_dl:
        xb, yb = xb.to(device), yb.to(device)
        logits = model(xb)                        # 1. forward
        loss = loss_fn(logits, yb)                # 2. loss
        optimizer.zero_grad()                     # 3. clear old gradients
        loss.backward()                           # 4. backward
        optimizer.step()                          # 5. update
    val_loss, val_acc = evaluate()
    print(f"epoch {epoch}: val_loss={val_loss:.4f} val_acc={val_acc:.3f}")
    if val_loss < best_val:
        best_val = val_loss
        torch.save(model.state_dict(), "best.pt") # checkpoint the best model
```

## Details that matter

- **`model.train()` vs `model.eval()`** switch dropout and normalization behavior. Forgetting `eval()` gives noisy validation scores.
- **`optimizer.zero_grad()`**: PyTorch accumulates gradients by default; clear them each step.
- **`torch.no_grad()`** during evaluation saves memory and time.
- **Logits**: the model outputs raw scores; `CrossEntropyLoss` applies softmax internally.
- **Checkpoints**: save `state_dict()` regularly. Load with `model.load_state_dict(torch.load("best.pt"))`.
- **Reproducibility**: set seeds (`torch.manual_seed(0)`) and record hyperparameters with each run.

## Tracking experiments

Log metrics, hyperparameters and checkpoints for every run with a tool like Weights & Biases, MLflow or TensorBoard, so you can compare runs and reproduce the best one.

## Convolutional networks, briefly

For images, **convolutional layers** (`nn.Conv2d`) slide small learned filters across the image, detecting local patterns wherever they occur. Swapping the model above for a small CNN raises FashionMNIST accuracy noticeably. In practice, for most image tasks you would fine-tune a pretrained model rather than train from scratch.

## Exercises

1. Train the model above and plot training and validation loss per epoch.
2. Replace the MLP with a small CNN (two `Conv2d` + `MaxPool2d` blocks, then a linear layer) and compare accuracy.
3. Add early stopping: stop training if validation loss has not improved for three epochs.
