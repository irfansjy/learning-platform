## Why probability?

Machine learning models do not output certainties. A spam classifier says "97% likely spam". A language model assigns a probability to every possible next token. Understanding probability helps you interpret outputs, set thresholds and evaluate models honestly.

## Basics

A probability is a number between 0 and 1. For events A and B:

- `P(not A) = 1 - P(A)`
- If independent, `P(A and B) = P(A) × P(B)`
- **Conditional probability**: `P(A | B)` is the probability of A given that B happened.

### Bayes' rule

```text
P(A | B) = P(B | A) × P(A) / P(B)
```

A classic example: a disease affects 1% of people. A test catches 99% of cases but also gives a false positive 5% of the time. If you test positive, how likely is it that you are sick?

```python
p_sick = 0.01
p_pos_given_sick = 0.99
p_pos_given_healthy = 0.05

p_pos = p_pos_given_sick * p_sick + p_pos_given_healthy * (1 - p_sick)
p_sick_given_pos = p_pos_given_sick * p_sick / p_pos
print(round(p_sick_given_pos, 3))   # 0.167
```

Only about 17%. **Base rates** matter enormously, which is also why a model with "99% accuracy" can be useless on rare events.

## Distributions

A **distribution** describes how likely each value is.

```python
import numpy as np
rng = np.random.default_rng(seed=42)

coin = rng.binomial(n=1, p=0.5, size=10)         # Bernoulli: yes/no outcomes
heights = rng.normal(loc=170, scale=8, size=1000) # normal (Gaussian): bell curve
dice = rng.integers(1, 7, size=1000)              # uniform over 1..6
```

The **normal distribution** shows up everywhere because sums of many small random effects tend toward it. Neural network weights are often initialized from it.

A language model's output is a **categorical distribution** over its vocabulary. **Softmax** turns raw scores into such a distribution:

```python
def softmax(scores: np.ndarray) -> np.ndarray:
    exp = np.exp(scores - scores.max())     # subtract max for numerical stability
    return exp / exp.sum()

softmax(np.array([2.0, 1.0, 0.1]))   # array([0.659, 0.242, 0.099])
```

## Descriptive statistics

```python
data = np.array([12, 15, 14, 10, 18, 95])
data.mean()        # 27.3  pulled up by the outlier
np.median(data)    # 14.5  robust to outliers
data.std()         # standard deviation: typical distance from the mean
np.percentile(data, [25, 75, 95])
```

Report medians and percentiles (p50, p95) for skewed data such as latencies and costs.

## Sampling and uncertainty

When you evaluate a model on 200 examples and get 85% accuracy, the true accuracy is uncertain. A rough 95% confidence interval for a proportion is `p ± 1.96 × sqrt(p(1-p)/n)`:

```python
p, n = 0.85, 200
margin = 1.96 * np.sqrt(p * (1 - p) / n)
print(f"{p:.2f} ± {margin:.2f}")   # 0.85 ± 0.05
```

So a change from 85% to 87% on 200 examples may just be noise. Keep this in mind in the evals course.

## Exercises

1. Simulate 10,000 rolls of two dice and plot (or print) how often each sum occurs. Which is most likely?
2. Recompute the disease example with a 10% base rate. What changes?
3. Two prompt versions score 82% and 86% on a 100-question eval. Compute confidence intervals and decide whether you can claim an improvement.
