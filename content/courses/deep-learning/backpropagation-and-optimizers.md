## Backpropagation

**Backpropagation** computes gradients for every parameter efficiently by applying the chain rule from the loss backwards through the network. Each operation only needs to know its local derivative and the gradient flowing back into it from above.

For `loss = L(f(g(x)))`:

```text
dL/dx = dL/df · df/dg · dg/dx
```

Frameworks build a **computational graph** of every operation during the forward pass, then walk it in reverse to compute gradients. This is called **automatic differentiation** (autograd). You write the forward pass; gradients come for free.

## Loss functions

| Task                                             | Output layer | Loss                 |
| ------------------------------------------------ | ------------ | -------------------- |
| Regression                                       | Linear       | Mean squared error   |
| Binary classification                            | Sigmoid      | Binary cross-entropy |
| Multiclass classification, next-token prediction | Softmax      | Cross-entropy        |

## Optimizers

Plain gradient descent uses the same step size for every parameter. Modern optimizers adapt:

- **SGD with momentum**: keeps a running average of gradients, smoothing noisy updates and speeding up progress along consistent directions.
- **Adam / AdamW**: adapts the step size per parameter using running averages of gradients and squared gradients. AdamW (Adam with decoupled weight decay) is the default for most deep learning, including transformers.

Training uses **mini-batches**: compute the gradient on a small random batch (for example 32 or 256 examples) rather than the full dataset. This is faster and the noise even helps generalization. One pass over the dataset is an **epoch**.

## Learning rate

The learning rate is the most important hyperparameter.

- Too high: loss explodes or bounces around.
- Too low: training crawls.

**Schedules** change it over time: a short **warmup** from near zero, then gradual decay (cosine decay is common for transformers).

## Training problems and fixes

| Symptom                               | Likely cause                                        | Fix                                                            |
| ------------------------------------- | --------------------------------------------------- | -------------------------------------------------------------- |
| Loss becomes NaN                      | Learning rate too high, exploding gradients         | Lower LR, gradient clipping                                    |
| Loss stuck from the start             | LR too low, bug in data or labels, dead activations | Overfit a single batch to test the pipeline                    |
| Training loss falls, validation rises | Overfitting                                         | More data, augmentation, dropout, weight decay, early stopping |
| Both losses high                      | Underfitting                                        | Bigger model, train longer, better features                    |

> **Tip:** Before a long training run, check that your model can drive the loss near zero on one tiny batch. If it cannot, there is a bug.

## Regularization in deep learning

- **Dropout**: randomly zero some activations during training so the network cannot rely on any single unit.
- **Weight decay**: penalize large weights.
- **Early stopping**: stop when validation loss stops improving.
- **Data augmentation**: create variations of training examples (flips and crops for images).
- **Normalization layers** (BatchNorm, LayerNorm) stabilize training; transformers use LayerNorm.

## Exercises

1. Add momentum to your XOR network from the previous lesson and compare convergence speed.
2. Train the XOR network with mini-batches of size 2 (shuffle each epoch).
3. Deliberately set a learning rate high enough to produce NaN losses, then fix it with gradient clipping.
