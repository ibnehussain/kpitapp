"""
Flask Web Application

A simple webserver using Flask to serve a basic web application.

This module initializes a Flask application with a single route that renders
the index.html template when accessed at the root URL.
"""
from flask import Flask, render_template

app = Flask(
    __name__,
    template_folder="frontend",   # render_template('index.html') → frontend/index.html
    static_folder="frontend",     # static files served from frontend/
    static_url_path="",           # mounted at URL root → /assets/css/style.css works
)

@app.route('/')
def home():
    """
    Home page route.
    
    Returns:
        str: Rendered HTML template from 'index.html'
    """
    return render_template('index.html')

if __name__ == '__main__':
    app.run(debug=True)

# factorial of a number
def factorial(n):
    if n < 0:
        raise ValueError("Factorial is not defined for negative numbers.")
    elif n == 0 or n == 1:
        return 1
    else:
        result = 1
        for i in range(2, n + 1):
            result *= i
        return result
    
    