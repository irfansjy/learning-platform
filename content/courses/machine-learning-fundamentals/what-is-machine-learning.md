## Programs that learn from examples

In traditional programming, you write the rules: "if the email contains 'free money', mark it as spam". In **machine learning**, you provide examples (emails labeled spam or not spam), and an algorithm learns rules that generalize to new examples. ML shines when rules are too complex or numerous to write by hand: recognizing images, understanding language, predicting demand, ranking search results.

```text
Traditional:  rules + data  --> answers
ML:           data + answers --> rules (a model)
```

## Types of machine learning

- **Supervised learning**: learn from labeled examples to predict a label.
  - **Regression** predicts a number (house price, time to complete a course).
  - **Classification** predicts a category (spam or not, which course a question is about).
- **Unsupervised learning**: find structure in unlabeled data (clustering students by behavior, reducing dimensions).
- **Self-supervised learning**: create labels from the data itself, such as predicting the next word in text. This is how large language models are pretrained.
- **Reinforcement learning**: learn by trial and error from rewards. Used, among other things, to fine-tune LLM behavior.

## The vocabulary

| Term             | Meaning                                                                |
| ---------------- | ---------------------------------------------------------------------- |
| Example / sample | One row of data                                                        |
| Features         | The inputs describing an example (X)                                   |
| Label / target   | What we want to predict (y)                                            |
| Model            | A function with learnable parameters that maps features to predictions |
| Training         | Adjusting parameters to reduce error on training data                  |
| Loss             | A number measuring prediction error                                    |
| Inference        | Using a trained model to predict on new data                           |
| Generalization   | Performing well on data the model has not seen                         |

## The workflow

1. **Define the problem and the metric**: what decision will predictions support, and how will you measure success?
2. **Collect and explore data.**
3. **Split data** into training, validation and test sets.
4. **Establish a baseline**: the simplest possible approach, such as always predicting the most common class.
5. **Train models**, starting simple.
6. **Evaluate** on validation data and analyze errors.
7. **Iterate** on features, data and models.
8. **Test once** on the held-out test set, then deploy and monitor.

## A first model in scikit-learn

```python
from sklearn.datasets import load_iris
from sklearn.model_selection import train_test_split
from sklearn.neighbors import KNeighborsClassifier

X, y = load_iris(return_X_y=True)                 # 150 flowers, 4 features, 3 species
X_train, X_test, y_train, y_test = train_test_split(X, y, test_size=0.25, random_state=42)

model = KNeighborsClassifier(n_neighbors=5)
model.fit(X_train, y_train)                        # train
print(model.score(X_test, y_test))                 # accuracy on unseen data, about 0.97
print(model.predict([[5.1, 3.5, 1.4, 0.2]]))      # predict a new flower
```

Every scikit-learn model follows the same `fit` / `predict` / `score` interface, so you can swap algorithms with one line.

## Where AI engineers fit

Many AI engineers today mostly build on pretrained models (LLMs and embeddings) rather than training models from scratch. The fundamentals in this course still matter every day: framing problems, splitting data correctly, choosing metrics, spotting leakage and overfitting, and analyzing errors are exactly the skills behind good evals and reliable AI features.

## Exercises

1. For each, say whether it is regression, classification, clustering or not an ML problem: predicting a student's final score; grouping support tickets by topic without labels; computing a cart total; flagging fraudulent payments.
2. Train the iris model with `n_neighbors` of 1, 5 and 25. What happens to the test accuracy?
3. Implement a baseline that always predicts the most common class in the training set (`sklearn.dummy.DummyClassifier`) and compare it with your model.
