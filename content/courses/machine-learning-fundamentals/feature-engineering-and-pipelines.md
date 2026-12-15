## Features matter more than algorithms

The way you represent data often matters more than which algorithm you choose. **Feature engineering** turns raw data into inputs a model can use well.

## Common transformations

| Raw data                                              | Transformation                                           |
| ----------------------------------------------------- | -------------------------------------------------------- |
| Numeric with very different scales                    | Standardize (`StandardScaler`)                           |
| Skewed numbers (income, prices)                       | Log transform                                            |
| Categories (country, course level)                    | One-hot encoding                                         |
| Ordered categories (beginner, intermediate, advanced) | Ordinal encoding                                         |
| Dates                                                 | Day of week, month, "days since signup"                  |
| Text                                                  | TF-IDF, or embeddings from a pretrained model            |
| Missing values                                        | Impute (median, most frequent) plus a "was missing" flag |

Domain knowledge creates the best features: "lessons completed in the last 7 days" predicts course completion far better than raw timestamps.

## Pipelines

Doing preprocessing by hand invites leakage and train/serve skew (transforming data differently in training and production). Bundle preprocessing and the model into one **pipeline**:

```python
from sklearn.compose import ColumnTransformer
from sklearn.ensemble import HistGradientBoostingClassifier
from sklearn.impute import SimpleImputer
from sklearn.pipeline import Pipeline
from sklearn.preprocessing import OneHotEncoder, StandardScaler

numeric = ["lessons_completed", "days_since_signup", "avg_quiz_score"]
categorical = ["track", "country", "signup_source"]

preprocess = ColumnTransformer([
    ("num", Pipeline([("impute", SimpleImputer(strategy="median")),
                      ("scale", StandardScaler())]), numeric),
    ("cat", OneHotEncoder(handle_unknown="ignore"), categorical),
])

model = Pipeline([
    ("prep", preprocess),
    ("clf", HistGradientBoostingClassifier()),
])

model.fit(X_train, y_train)          # preprocessing is fit on training data only
model.predict(X_new)                 # identical transformations at prediction time
```

The pipeline works with cross-validation and grid search, and preprocessing is re-fit inside each fold, which prevents leakage.

## Saving and serving a model

```python
import joblib
joblib.dump(model, "completion_model.joblib")
loaded = joblib.load("completion_model.joblib")
```

To serve predictions, load the pipeline once at startup in a small API (FastAPI is common in Python), validate the input, and call `predict`. Record the model version and the training data date alongside every prediction so you can debug later.

## Monitoring

Data in production drifts away from training data: new countries, new user behavior, changed upstream systems. Monitor input feature distributions and prediction distributions, and retrain on fresh data when they shift.

## Exercises

1. Build a pipeline that predicts whether a student completes a course, from a synthetic dataset you generate with numeric and categorical features and missing values.
2. Add a text feature (a free-text "goal" field) with `TfidfVectorizer` inside the `ColumnTransformer`.
3. Wrap your saved model in a FastAPI endpoint that validates input with Pydantic and returns a probability.
