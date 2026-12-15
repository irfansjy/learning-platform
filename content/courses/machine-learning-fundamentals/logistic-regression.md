## Predicting a category

**Logistic regression**, despite its name, is a classification model. It computes a weighted sum like linear regression, then squashes it through the **sigmoid** function into a probability between 0 and 1:

```text
p = 1 / (1 + e^-(w·x + b))
```

If `p` is above a **threshold** (0.5 by default), predict the positive class.

```python
from sklearn.datasets import load_breast_cancer
from sklearn.linear_model import LogisticRegression
from sklearn.model_selection import train_test_split
from sklearn.pipeline import make_pipeline
from sklearn.preprocessing import StandardScaler

X, y = load_breast_cancer(return_X_y=True)
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, stratify=y, random_state=0)

clf = make_pipeline(StandardScaler(), LogisticRegression(max_iter=1000))
clf.fit(X_train, y_train)

proba = clf.predict_proba(X_test)[:, 1]    # probability of class 1
pred = clf.predict(X_test)
```

`stratify=y` keeps class proportions the same in the train and test splits, which matters for imbalanced data.

## Classification metrics

Accuracy alone misleads when classes are imbalanced. If 1% of payments are fraud, predicting "not fraud" always is 99% accurate and useless. Use the **confusion matrix**:

|                   | Predicted positive  | Predicted negative  |
| ----------------- | ------------------- | ------------------- |
| Actually positive | True positive (TP)  | False negative (FN) |
| Actually negative | False positive (FP) | True negative (TN)  |

- **Precision** = TP / (TP + FP): when we say positive, how often are we right?
- **Recall** = TP / (TP + FN): of all real positives, how many did we catch?
- **F1**: the harmonic mean of precision and recall.
- **ROC AUC**: how well the model ranks positives above negatives across all thresholds.

```python
from sklearn.metrics import classification_report, confusion_matrix, roc_auc_score
print(confusion_matrix(y_test, pred))
print(classification_report(y_test, pred))
print(roc_auc_score(y_test, proba))
```

## Choosing a threshold

The threshold trades precision against recall. For cancer screening, missing a case is costly, so lower the threshold for higher recall. For an automated "this email is spam, delete it" action, false positives are costly, so raise it.

```python
pred_high_recall = (proba >= 0.3).astype(int)
```

Choose the threshold on validation data based on the real costs of each error type. You will make the same kind of decision when you set pass/fail cutoffs for LLM-graded evals.

## Multiclass

Logistic regression extends to many classes with **softmax**, the same function an LLM uses to produce next-token probabilities.

## Exercises

1. Train the breast cancer classifier and print the confusion matrix. Which error type is more common?
2. Plot precision and recall against threshold (`precision_recall_curve`) and pick a threshold that gives at least 98% recall.
3. Build a spam classifier on a small text dataset using `TfidfVectorizer` plus logistic regression, and inspect the words with the largest positive weights.
