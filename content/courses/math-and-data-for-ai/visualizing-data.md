## Plots reveal what tables hide

Summary statistics can be identical for very different data. A plot shows outliers, skew, clusters and trends at a glance. Visualizing data before modeling, and visualizing model errors after, is a core habit of good AI engineers.

## Matplotlib basics

```python
import matplotlib.pyplot as plt
import numpy as np

rng = np.random.default_rng(0)
x = rng.uniform(0, 10, 100)
y = 3 * x + 2 + rng.normal(0, 2, 100)

fig, ax = plt.subplots(figsize=(6, 4))
ax.scatter(x, y, alpha=0.6, label="data")
ax.plot([0, 10], [2, 32], color="black", label="y = 3x + 2")
ax.set_xlabel("hours studied")
ax.set_ylabel("quiz score")
ax.set_title("Study time vs score")
ax.legend()
fig.tight_layout()
fig.savefig("study.png", dpi=150)
```

pandas has quick plotting built in: `df["progress"].hist(bins=20)` or `df.plot.scatter(x="minutes", y="score")`.

## Choosing a chart

| Question                             | Chart                             |
| ------------------------------------ | --------------------------------- |
| How is one variable distributed?     | Histogram, box plot               |
| How do two numeric variables relate? | Scatter plot                      |
| How does something change over time? | Line chart                        |
| How do categories compare?           | Bar chart (sorted)                |
| How do many variables correlate?     | Heatmap of the correlation matrix |

Seaborn builds on Matplotlib with good defaults for statistical plots:

```python
import seaborn as sns
sns.boxplot(data=df, x="track", y="progress")
sns.heatmap(df.select_dtypes("number").corr(), annot=True, cmap="vlag", center=0)
```

## Plots you will make as an AI engineer

- **Learning curves**: training and validation loss per epoch, to spot overfitting.
- **Confusion matrices**: which classes a classifier mixes up.
- **Score distributions**: eval scores across prompt versions.
- **Latency and cost histograms** for LLM calls.

## Good chart habits

- Label axes with units, and give the chart a title that states the takeaway.
- Start bar charts at zero.
- Avoid 3D and pie charts for comparisons.
- Use color purposefully and keep it readable for color-blind viewers.

## Exercises

1. Plot the distribution of a numeric column from your pandas exercise with a histogram and a box plot. Which shows outliers more clearly?
2. Make a correlation heatmap for a dataset and describe the two strongest relationships.
3. Plot the loss curve from your gradient descent exercise in the derivatives lesson.
