# Predicting Next-Hour PM2.5 Exceedances

Joseph Tseng | Graduate machine learning project, University of Washington Bothell

A reproducible classification study of hourly PM2.5 exceedances at the Changping air-quality monitoring station in Beijing. The objective is to predict whether the next hour's concentration exceeds a study threshold of 15 µg/m³ using current PM2.5 and weather observations.

## Methodology

- Start with 35,064 hourly observations from March 2013 through February 2017; retain 34,071 valid consecutive-hour pairs after excluding missing PM2.5 values.
- Split observations chronologically into 70% training, 15% validation and 15% test sets (23,849 / 5,111 / 5,111).
- Impute missing weather values with training-set medians and wind-direction mode; standardize numeric variables and one-hot encode wind direction in scikit-learn pipelines.
- Compare logistic regression and random forest across three feature sets: current PM2.5 only, weather only, and combined.
- Use the current hour's exceedance classification as a persistence baseline.
- Select combined logistic regression using validation results, then evaluate on the held-out test set.
- Estimate uncertainty in the paired F1 difference with 2,000 circular moving-block bootstrap repetitions at block sizes 12, 24 and 48.

## Held-out test results

| Metric | Persistence | Combined logistic regression |
| --- | ---: | ---: |
| Accuracy | 0.9059 | 0.9094 |
| F1 | 0.9377 | 0.9397 |
| ROC-AUC | 0.8728 | 0.9629 |
| Class 0 recall | 0.8080 | 0.8304 |
| Class 1 recall | 0.9376 | 0.9350 |
| Detected upward crossings (of 241) | 0 | 36 |
| False alerts | 0 | 37 |

The observed F1 difference is +0.002035. All three 95% moving-block bootstrap confidence intervals include zero:

| Block size | 95% CI for F1 difference |
| ---: | :--- |
| 12 | [-0.001177, +0.005117] |
| 24 | [-0.001288, +0.005149] |
| 48 | [-0.001352, +0.005359] |

The model has a higher ROC-AUC than the persistence baseline, but the F1 improvement is not statistically conclusive. The combined model detected 36 of 241 upward crossings; it also produced 37 false alerts. This is a retrospective, single-station research experiment, not a production warning system. The fixed 15 µg/m³ threshold is a study definition rather than a claim about an official hourly air-quality standard.

## Run locally

The original implementation is preserved in `project.py`. Original environment: Python 3.10.21; dependency versions are listed in `requirements.txt`.

1. Download `PRSA2017_Data_20130301-20170228.zip` from the [UCI dataset page](https://archive.ics.uci.edu/dataset/501/beijing+multi+site+air+quality).
2. Extract `PRSA_Data_Changping_20130301-20170228.csv` and place it next to `project.py`. The raw dataset is retrieved from its official source rather than duplicated in this repository.
3. From this project directory, run:

```bash
python -m venv .venv
# macOS / Linux:
source .venv/bin/activate
# Windows PowerShell: .venv\Scripts\Activate.ps1
python -m pip install -r requirements.txt
python project.py
```

The script prints chronological splits, validation classification and crossing metrics, final test results and bootstrap intervals. Random forest and bootstrap random seeds are set to 42.

## Data attribution

Chen, S. (2017). *Beijing Multi-Site Air Quality* [Dataset]. UCI Machine Learning Repository. https://doi.org/10.24432/C5RK5G.

The dataset is available under the [Creative Commons Attribution 4.0 International license](https://creativecommons.org/licenses/by/4.0/). The project uses the Changping station subset. The dataset license applies to the data, not to the original project code.

[Portfolio](https://josephtseng1.github.io/)
