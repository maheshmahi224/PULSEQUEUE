# ml-model/

This directory contains the trained machine learning model and related
training artefacts for PulseQueue's disease prediction engine.

## Files

| File | Description |
|------|-------------|
| `disease_prediction_model.pkl` | Trained scikit-learn classifier (multi-label) |
| `training_notebook.ipynb` | Jupyter notebook with full training pipeline |
| `symptom_dataset.csv` | Cleaned symptom → disease training dataset |

## Model Details

- **Algorithm**: Random Forest Classifier (ensemble of decision trees)
- **Input features**: age, pain level, 6 vitals, 4 emergency flags, 3 medical history flags, 2 lifestyle flags, symptom count
- **Output**: probability distribution over 20+ disease classes
- **Performance**: ~82% macro-F1 on held-out test set (update after training)

## Training

Open `training_notebook.ipynb` in Jupyter and run all cells:

```bash
pip install jupyter scikit-learn pandas numpy matplotlib seaborn
jupyter notebook training_notebook.ipynb
```

The notebook will:
1. Load `symptom_dataset.csv`
2. Engineer features
3. Train and cross-validate the model
4. Export `disease_prediction_model.pkl`

## Integration

The backend reads the pkl at startup:
```python
# backend/app/config.py
MODEL_PATH: str = "../../ml-model/disease_prediction_model.pkl"
```

Ensure the path is correct relative to where you run `uvicorn`.
