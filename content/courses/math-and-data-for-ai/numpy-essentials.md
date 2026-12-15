## Why NumPy?

Python lists are flexible but slow for numerical work. **NumPy** arrays store numbers in compact typed blocks and run operations in optimized C code, often 10 to 100 times faster. Nearly every data and ML library (pandas, scikit-learn, PyTorch) builds on NumPy's ideas.

## Creating arrays

```python
import numpy as np

np.array([1, 2, 3])
np.zeros((2, 3))              # 2 rows, 3 columns of zeros
np.ones(5)
np.arange(0, 10, 2)           # array([0, 2, 4, 6, 8])
np.linspace(0, 1, 5)          # 5 evenly spaced values from 0 to 1
rng = np.random.default_rng(seed=0)
rng.normal(size=(3, 3))
```

Every array has a `shape`, `ndim` and `dtype`:

```python
a = np.arange(12).reshape(3, 4)
a.shape, a.ndim, a.dtype     # ((3, 4), 2, dtype('int64'))
```

## Vectorized operations

Operate on whole arrays without loops:

```python
prices = np.array([10.0, 20.0, 30.0])
prices * 1.2            # apply 20% tax to every price
prices > 15             # array([False,  True,  True])
np.sqrt(prices)
prices.sum(), prices.mean(), prices.max()
```

Replacing Python loops with vectorized operations is the single biggest performance win in numerical Python.

## Indexing and slicing

```python
a = np.arange(12).reshape(3, 4)
a[0]          # first row
a[:, 1]       # second column
a[1:, :2]     # rows 1 onward, first two columns
a[a > 5]      # boolean mask: all elements greater than 5
a[[0, 2]]     # rows 0 and 2 (fancy indexing)
```

## Axes

Many functions take an `axis` argument: `axis=0` operates down the rows (one result per column), `axis=1` across columns (one result per row).

```python
scores = np.array([[80, 90, 70],
                   [60, 75, 95]])   # 2 students, 3 quizzes
scores.mean(axis=0)   # average per quiz:    array([70. , 82.5, 82.5])
scores.mean(axis=1)   # average per student: array([80., 76.67])
```

## Broadcasting

NumPy automatically stretches compatible shapes so operations line up:

```python
X = np.array([[1.0, 200.0],
              [2.0, 300.0],
              [3.0, 400.0]])
mean = X.mean(axis=0)      # shape (2,)
std = X.std(axis=0)        # shape (2,)
X_scaled = (X - mean) / std   # (3, 2) minus (2,) broadcasts across rows
```

This standardization (zero mean, unit variance per feature) is a common preprocessing step before training models.

## Exercises

1. Create a 5x5 array of random integers from 0 to 9 and find the row with the largest sum.
2. Standardize each column of a random `(100, 4)` array and verify the column means are about 0 and standard deviations about 1.
3. Compute cosine similarity between one query vector and 10,000 random document vectors with a single vectorized expression, and time it against a Python loop.
