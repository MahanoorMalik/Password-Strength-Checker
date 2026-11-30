# Password Strength Checker

An end-to-end machine learning web application that takes a password as input and predicts its strength class as **Weak (0)**, **Medium (1)**, or **Strong (2)** in real time[span_3](start_span)[span_3](end_span)[span_4](start_span)[span_4](end_span).

- **Model & Vectorizer:** Logistic Regression with character n-gram TF-IDF (`ngram_range=(1, 3)`), achieving ~92.6% accuracy[span_5](start_span)[span_5](end_span)[span_6](start_span)[span_6](end_span)
- **Backend:** Python Flask (`app.py`)[span_7](start_span)[span_7](end_span)
- **Frontend:** HTML, CSS, and JavaScript (`static/`)[span_8](start_span)[span_8](end_span)
- **Model Training:** Google Colab (`password_strength_training.ipynb`)[span_9](start_span)[span_9](end_span)
- **Repository:** `https://github.com/MahnoorMalik/Password-Strength-Checker`[span_10](start_span)[span_10](end_span)

## Project Workflow & Overview

1. **Data Preparation & Cleaning:** Cleaned the password dataset by handling missing/empty values and removing noisy entries so the model learns clean patterns[span_11](start_span)[span_11](end_span)[span_12](start_span)[span_12](end_span).
2. **Feature Extraction & Model Training (Google Colab):** Converted passwords into numerical features using TF-IDF (`tfidf_vectorizer.pkl`) and trained a Logistic Regression classifier (`password_model.pkl`) to classify Weak, Medium, and Strong passwords[span_13](start_span)[span_13](end_span)[span_14](start_span)[span_14](end_span).
3. **Web Application (Flask + Frontend):** Built a Flask backend (`app.py`) connected to a frontend interface (`static/index.html`, `static/style.css`, `static/app.js`) to test passwords locally and inspect predictions[span_15](start_span)[span_15](end_span).
4. **Version Control (GitHub):** Uploaded project files and training notebook via the GitHub web interface while keeping local environment folders (`venv/`, `__pycache__/`) out of the repository[span_16](start_span)[span_16](end_span)[span_17](start_span)[span_17](end_span).

## Project Structure

| File / Folder | Purpose |
| :--- | :--- |
| `app.py` | Flask backend server that loads the saved model and vectorizer and handles predictions |
| `requirements.txt` | Python dependencies required to run the project |
| `model/password_model.pkl` | Saved trained Logistic Regression model |
| `model/tfidf_vectorizer.pkl` | Saved fitted character n-gram TF-IDF vectorizer |
| `static/index.html` | Frontend webpage layout |
| `static/style.css` | Frontend styling and design |
| `static/app.js` | Frontend JavaScript logic connecting user input with the Flask backend |
| `password_strength_training.ipynb` | Google Colab notebook containing data preprocessing, model training, and evaluation |

## How to Run Locally

1. Download or clone this repository and open the project folder in **VS Code**(start_span)[span_18](end_span).
2. Create and activate a virtual environment:
   ```bash
   python -m venv venv
   venv\Scripts\activate
3. Install the required packages:
   ```bash
   pip install -r requirements.txt
4.Run the Flask web Application 
python app.py
5. Open the local URL displayed in the terminal (such as http://127.0.0.1:5000) in your web browswer 

Difficulties Faced & Solutions
​Environment & Folder Setup: 
Avoided nested folder confusion and kept venv/ and __pycache__/ out of GitHub so the repository stays clean and reproducible on any machine.

​Uploading Without Git CLI:
Since Git was not installed locally, files were uploaded directly through the GitHub web interface (Add file -> Upload files) and directly from Google Colab (Save a copy in GitHub).
​Browser & Link Verification:
Verified that the repository is Public and accessible across devices using the exact URL.
​Limitations & Future Improvements
​Class Imbalance:
Around three-quarters of the dataset belongs to the Medium class (~74%), which makes overall accuracy (~92.6%) higher than recall on smaller classes such as Weak.
​Lowercase Vectorization:
Because the TF-IDF vectorizer converts text to lowercase, uppercase vs. lowercase differences are not captured directly.
​Learning Scope:
This application is built as a machine learning learning project running locally and is not intended as a production security or breach-checking tool.
