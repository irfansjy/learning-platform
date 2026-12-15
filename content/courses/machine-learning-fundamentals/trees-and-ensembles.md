## Decision trees

A **decision tree** learns a sequence of yes/no questions about features: "Is income above 5.2? Is the house older than 30 years?" Each leaf gives a prediction. Trees handle nonlinear relationships and feature interactions, need no feature scaling, and are easy to visualize, but a single deep tree overfits badly.

```python
from sklearn.tree import DecisionTreeClassifier, export_text
tree = DecisionTreeClassifier(max_depth=3).fit(X_train, y_train)
print(export_text(tree, feature_names=list(feature_names)))
```

## Ensembles: many trees are better than one

### Random forests

Train many trees, each on a random sample of rows and features, and average their predictions. The randomness makes trees disagree in different ways, and averaging cancels much of the noise.

```python
from sklearn.ensemble import RandomForestClassifier
rf = RandomForestClassifier(n_estimators=300, n_jobs=-1, random_state=0)
rf.fit(X_train, y_train)
```

Random forests are robust and work well with little tuning.

### Gradient boosting

Train trees **sequentially**, each one correcting the errors of the ones before. Gradient-boosted trees (XGBoost, LightGBM, CatBoost, and scikit-learn's `HistGradientBoostingClassifier`) are usually the most accurate models for **tabular data**, and they win many real-world prediction tasks over deep learning.

```python
from sklearn.ensemble import HistGradientBoostingClassifier
gb = HistGradientBoostingClassifier(max_iter=300, learning_rate=0.05, early_stopping=True)
gb.fit(X_train, y_train)
```

Key hyperparameters: number of trees, learning rate, tree depth or leaf count. Use early stopping on validation data to avoid overfitting.

## Feature importance

Ensembles can report which features they rely on. **Permutation importance** is more trustworthy than the built-in impurity-based importance: shuffle one feature at a time on validation data and measure how much the score drops.

```python
from sklearn.inspection import permutation_importance
result = permutation_importance(gb, X_val, y_val, n_repeats=10, random_state=0)
```

## When to use what

| Data                       | Good first choices                                                         |
| -------------------------- | -------------------------------------------------------------------------- |
| Tabular (rows and columns) | Gradient boosting, random forest, logistic/linear regression as a baseline |
| Text understanding         | Pretrained embeddings or LLMs                                              |
| Images, audio              | Pretrained deep learning models                                            |
| Very small datasets        | Simple models with strong regularization                                   |

## Exercises

1. Compare logistic regression, a random forest and gradient boosting on the breast cancer dataset with 5-fold cross-validation.
2. Plot the permutation importance of the top 10 features of your best model.
3. Train gradient boosting on the California housing data and compare RMSE with linear regression.
