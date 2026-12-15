## DataFrames

**pandas** gives you the **DataFrame**: a table with named columns of different types, like a spreadsheet or SQL table you control from Python. Most real-world data work, including preparing training data and analyzing model results, happens in pandas or the newer, faster **Polars**, which has a similar style.

```python
import pandas as pd

df = pd.read_csv("enrollments.csv")     # also read_json, read_parquet, read_sql
df.head()           # first rows
df.info()           # columns, types, missing values
df.describe()       # summary statistics for numeric columns
df.shape            # (rows, columns)
```

## Selecting and filtering

```python
df["course_slug"]                          # one column (a Series)
df[["student_id", "progress"]]            # several columns
df[df["progress"] >= 0.8]                  # filter rows
df[(df["track"] == "ai-engineer") & (df["progress"] < 0.2)]
df.loc[df["progress"].isna(), "progress"] = 0.0   # set values where a condition holds
```

## Cleaning data

Real data is messy. Typical steps:

```python
df = df.drop_duplicates()
df["enrolled_at"] = pd.to_datetime(df["enrolled_at"])
df["course_slug"] = df["course_slug"].str.strip().str.lower()
df = df.dropna(subset=["student_id"])
df["progress"] = df["progress"].clip(0, 1)
```

> **Tip:** Always look at the data before modeling it. Print samples, check value counts (`df["level"].value_counts()`), and plot distributions. Most model problems are data problems.

## Creating columns

```python
df["completed"] = df["progress"] >= 1.0
df["enroll_month"] = df["enrolled_at"].dt.to_period("M")
```

## Grouping and aggregating

```python
summary = (
    df.groupby("course_slug")
      .agg(students=("student_id", "nunique"),
           avg_progress=("progress", "mean"),
           completion_rate=("completed", "mean"))
      .sort_values("students", ascending=False)
)
```

This is the pandas equivalent of SQL's `GROUP BY`.

## Joining

```python
courses = pd.read_csv("courses.csv")
merged = df.merge(courses, left_on="course_slug", right_on="slug", how="left")
```

## Saving

Prefer **Parquet** over CSV for anything non-trivial: it keeps types, is compressed and is much faster to read.

```python
summary.to_parquet("course_summary.parquet")
```

## Exercises

1. Load a public dataset (for example a Kaggle CSV) and write down five observations from `info`, `describe` and `value_counts`.
2. Clean a dataset with missing values, duplicates and inconsistent text, documenting each decision.
3. Reproduce a `GROUP BY` and `JOIN` query from the SQL course in pandas and confirm the results match.
