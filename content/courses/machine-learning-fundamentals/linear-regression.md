## Predicting a number

**Linear regression** predicts a numeric target as a weighted sum of features:

```text
prediction = w₁·x₁ + w₂·x₂ + ... + wₙ·xₙ + b
```

It is simple, fast, interpretable (each weight says how much a feature pushes the prediction) and a strong baseline. You already trained one by gradient descent in the math course; now let's use scikit-learn.

## Training

```python
import numpy as np
import pandas as pd
from sklearn.datasets import fetch_california_housing
from sklearn.linear_model import LinearRegression
from sklearn.metrics import mean_absolute_error, root_mean_squared_error, r2_score
from sklearn.model_selection import train_test_split

data = fetch_california_housing(as_frame=True)
X, y = data.data, data.target          # target: median house value in $100,000s

X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.2, random_state=0)

model = LinearRegression()
model.fit(X_train, y_train)
pred = model.predict(X_test)

print("MAE ", mean_absolute_error(y_test, pred))
print("RMSE", root_mean_squared_error(y_test, pred))
print("R²  ", r2_score(y_test, pred))

coefs = pd.Series(model.coef_, index=X.columns).sort_values()
print(coefs)
```

## Regression metrics

| Metric | Meaning                                                                                | Notes                                     |
| ------ | -------------------------------------------------------------------------------------- | ----------------------------------------- |
| MAE    | Average absolute error                                                                 | Same units as the target; easy to explain |
| RMSE   | Square root of the average squared error                                               | Penalizes large errors more               |
| R²     | Fraction of variance explained (1 is perfect, 0 is no better than predicting the mean) | Unitless; can be negative                 |

Always compare against a **baseline** such as predicting the training mean.

## Assumptions and pitfalls

- Linear models capture straight-line relationships. Curved relationships need transformed features (for example `log(income)` or `age²`) or a nonlinear model.
- **Feature scale** matters for interpreting coefficients and for regularized models. Standardize features first.
- **Outliers** can pull the line strongly. Look at your data.
- Correlated features make individual coefficients unstable.

## Regularization

With many features, a model can fit noise. **Regularization** adds a penalty for large weights:

- **Ridge** (L2) shrinks all weights.
- **Lasso** (L1) can push weights to exactly zero, performing feature selection.

```python
from sklearn.linear_model import Ridge
Ridge(alpha=1.0).fit(X_train, y_train)
```

`alpha` controls the strength; choose it with validation (next lessons).

## Exercises

1. Train the California housing model and report MAE in dollars. Compare to a baseline that predicts the mean.
2. Plot predicted vs actual values. Where does the model do worst?
3. Add a `log` of `MedInc` as a feature and see whether the error improves.
