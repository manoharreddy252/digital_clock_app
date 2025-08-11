from flask import Flask, render_template
from datetime import datetime

app = Flask(__name__)

@app.route('/')
def index():
    """Main route that displays the digital clock"""
    return render_template('index.html')

@app.route('/api/time')
def get_time():
    """API endpoint to get current time"""
    current_time = datetime.now().strftime('%H:%M:%S')
    current_date = datetime.now().strftime('%A, %B %d, %Y')
    return {
        'time': current_time,
        'date': current_date
    }

if __name__ == '__main__':
    app.run(debug=True, host='0.0.0.0', port=8080)
