## Learning without labels

Labels are expensive. **Unsupervised learning** finds structure in data without them: groups of similar items, the main directions of variation, unusual points.

## Clustering with k-means

**k-means** splits data into k clusters by repeatedly assigning each point to the nearest cluster center and moving each center to the mean of its points.

```python
from sklearn.cluster import KMeans
from sklearn.preprocessing import StandardScaler

X_scaled = StandardScaler().fit_transform(student_features)
kmeans = KMeans(n_clusters=4, n_init="auto", random_state=0).fit(X_scaled)
labels = kmeans.labels_
```

Then interpret the clusters by looking at their average features: perhaps "binge learners", "steady weekly learners", "stalled after week one" and "quiz skippers". Clustering is exploratory; the clusters are only useful if they mean something for a decision.

Choosing k: try several values and look at the **silhouette score** and, more importantly, whether the clusters are interpretable.

Other algorithms: **DBSCAN/HDBSCAN** find clusters of arbitrary shape and mark noise points; **hierarchical clustering** builds a tree of nested clusters.

## Dimensionality reduction

High-dimensional data (such as 1,024-dimensional embeddings) is hard to visualize and can be slow to work with.

- **PCA** (principal component analysis) finds the directions of greatest variance and projects data onto the top few. It is linear, fast, and good for compression and denoising.
- **t-SNE** and **UMAP** are nonlinear methods for 2D visualization that keep similar points close together.

```python
from sklearn.decomposition import PCA
coords = PCA(n_components=2).fit_transform(embeddings)
```

A classic AI engineering use: embed thousands of user questions, reduce them to 2D, and plot them to discover which topics users ask about most. Then cluster to label the topics.

## Anomaly detection

Find unusual points: fraud, broken sensors, abusive usage. `IsolationForest` isolates outliers with random splits:

```python
from sklearn.ensemble import IsolationForest
detector = IsolationForest(contamination=0.01, random_state=0).fit(X_scaled)
is_outlier = detector.predict(X_scaled) == -1
```

## Exercises

1. Generate synthetic student activity data with three hidden behavior types, cluster it with k-means, and check whether the clusters recover the types.
2. Embed 200 short texts with any embedding model (or use TF-IDF vectors), reduce to 2D with PCA, and plot them colored by k-means cluster.
3. Use Isolation Forest to flag the most unusual rows in a dataset of your choice and inspect them.
