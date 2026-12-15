## Why linear algebra?

In AI, almost everything is represented as lists of numbers. An image is a grid of pixel values. A sentence becomes an **embedding**, a vector of hundreds or thousands of numbers that captures its meaning. A neural network layer is a matrix multiplication. You do not need to prove theorems, but you do need intuition for what vectors and matrices are and what operations on them mean.

We will use NumPy throughout. Install it with `uv add numpy` or `pip install numpy`.

## Vectors

A **vector** is an ordered list of numbers. Geometrically, a 2D vector is an arrow from the origin to a point.

```python
import numpy as np

a = np.array([3.0, 4.0])
b = np.array([1.0, 2.0])

a + b          # array([4., 6.])     add element-wise
2 * a          # array([6., 8.])     scale
np.linalg.norm(a)   # 5.0           length (magnitude): sqrt(3² + 4²)
```

In machine learning, a vector often describes one example: a house as `[square_meters, bedrooms, age]`, or a piece of text as its embedding.

## The dot product

The **dot product** multiplies matching elements and sums them:

```python
np.dot(a, b)   # 3*1 + 4*2 = 11.0
a @ b          # same thing
```

Geometrically, `a · b = |a| |b| cos(θ)`, where θ is the angle between them. So the dot product measures **how much two vectors point in the same direction**. This is the heart of semantic search.

### Cosine similarity

Divide by the lengths to get a similarity between -1 and 1 that ignores magnitude:

```python
def cosine_similarity(u: np.ndarray, v: np.ndarray) -> float:
    return float(u @ v / (np.linalg.norm(u) * np.linalg.norm(v)))

cat = np.array([0.9, 0.8, 0.1])
kitten = np.array([0.85, 0.75, 0.2])
car = np.array([0.1, 0.2, 0.95])

cosine_similarity(cat, kitten)   # ~0.99, very similar
cosine_similarity(cat, car)      # ~0.29, not similar
```

Real embeddings have far more dimensions, but the idea is exactly this. In the RAG course you will search thousands of documents by computing similarities like these.

## Matrices

A **matrix** is a 2D grid of numbers, with shape `(rows, columns)`. A dataset is often a matrix: one row per example, one column per feature.

```python
X = np.array([
    [120, 3, 10],   # house 1: m², bedrooms, age
    [80,  2, 30],   # house 2
    [200, 5, 2],    # house 3
])
X.shape   # (3, 3)
X.T       # transpose: swap rows and columns
```

## Matrix multiplication

Multiplying a matrix by a vector takes the dot product of each row with the vector:

```python
weights = np.array([2000, 10000, -500])   # value per m², per bedroom, per year of age
X @ weights   # array([265000., 165000., 449000.]) predicted prices
```

That single line is a linear model making predictions for every house at once. A neural network layer does the same thing with a weight **matrix**, transforming each input vector into a new vector:

```python
W = np.random.randn(3, 4)    # maps 3 features to 4 outputs
X @ W                        # shape (3, 4)
```

The rule for shapes: `(m, n) @ (n, p)` gives `(m, p)`. The inner dimensions must match. Shape errors are the most common bug in ML code, so print `.shape` often.

## Exercises

1. Compute the cosine similarity between `[1, 0]` and `[0, 1]`, and between `[1, 1]` and `[2, 2]`. Explain the results geometrically.
2. Given three "document" vectors and a "query" vector of your choosing, rank the documents by cosine similarity using one matrix operation.
3. Predict the shape of `A @ B` for `A` of shape `(32, 768)` and `B` of shape `(768, 10)`, then check in NumPy. What could the 32, 768 and 10 represent?

## Further reading

- 3Blue1Brown, _Essence of Linear Algebra_ video series.
