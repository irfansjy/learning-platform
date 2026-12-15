## The goal is generalization

A model that memorizes its training data is useless; we care about performance on **new** data. The two failure modes:

- **Underfitting**: the model is too simple to capture the pattern. Training error and validation error are both high.
- **Overfitting**: the model fits noise in the training data. Training error is low, but validation error is much higher.

```python
from sklearn.tree import DecisionTreeRegressor

for depth in [1, 3, 5, 10, 20, None]:
    m = DecisionTreeRegressor(max_depth=depth, random_state=0).fit(X_train, y_train)
    print(depth, round(m.score(X_train, y_train), 3), round(m.score(X_val, y_val), 3))
# deeper trees: training R² climbs to 1.0 while validation R² peaks, then falls
```

## Train, validation, test

- **Training set**: fit model parameters.
- **Validation set**: compare models, tune hyperparameters, choose thresholds.
- **Test set**: a final, honest estimate. Use it **once**, at the end. If you tune against it, it stops being honest.

A common split is 70/15/15, adjusted for dataset size.

## Cross-validation

With limited data, a single validation split is noisy. **k-fold cross-validation** trains k times, each time validating on a different fold, and averages the scores:

```python
from sklearn.model_selection import cross_val_score
scores = cross_val_score(model, X_train, y_train, cv=5, scoring="r2")
print(scores.mean(), scores.std())
```

## Data leakage

**Leakage** happens when information that would not be available at prediction time sneaks into training, producing great validation scores and a model that fails in production. Common causes:

- Fitting a scaler or encoder on the full dataset before splitting (fit preprocessing on the training data only; pipelines do this for you).
- Features computed from the future ("total purchases this year" when predicting a purchase in March).
- Duplicates or near-duplicates across train and test sets.
- For time series, random splits. Split by time instead: train on the past, validate on the future.
- Splitting rows from the same user across sets when you will predict for new users. Use group splits.

> **Warning:** If results look too good to be true, suspect leakage first.

## Error analysis

Aggregate metrics tell you how good a model is; **error analysis** tells you how to improve it. Look at the examples the model gets wrong, group them, and count:

```python
errors = X_val.assign(actual=y_val, pred=model.predict(X_val))
errors["abs_err"] = (errors.actual - errors.pred).abs()
print(errors.sort_values("abs_err", ascending=False).head(20))
```

You might find mislabeled data, a missing feature, or a segment (such as one region or one type of input) where the model fails. This same practice, reading the failures, is the core of evaluating LLM applications.

## Hyperparameter tuning

Hyperparameters (tree depth, regularization strength) are set before training. Search over them with cross-validation:

```python
from sklearn.model_selection import GridSearchCV
search = GridSearchCV(DecisionTreeRegressor(random_state=0), {"max_depth": [3, 5, 8, 12]}, cv=5)
search.fit(X_train, y_train)
print(search.best_params_, search.best_score_)
```

## Exercises

1. Reproduce the depth experiment above and plot training vs validation score against depth.
2. Create a leakage bug deliberately (scale before splitting, or add a feature derived from the target) and observe the inflated score.
3. Do error analysis on your housing model: which 20 predictions are worst, and what do they have in common?
