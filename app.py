# File: app.py
from flask import Flask, render_template, request, redirect, url_for, send_file
from flask_sqlalchemy import SQLAlchemy
import pdfkit
import xlsxwriter
import os
from io import BytesIO

app = Flask(__name__)
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///projects.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
db = SQLAlchemy(app)

# Models
class Project(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    name = db.Column(db.String(100), nullable=False)
    #chain = db.Column(db.String(100), nullable=False)
    location = db.Column(db.String(200), nullable=False)
    address = db.Column(db.String(200), nullable=False)
    product = db.Column(db.String(100), nullable=False)

class Task(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    project_id = db.Column(db.Integer, db.ForeignKey('project.id'), nullable=False)
    date = db.Column(db.String(50), nullable=False)
    time = db.Column(db.String(50), nullable=False)
    hours = db.Column(db.Float, nullable=False)
    details = db.Column(db.Text, nullable=False)
    status = db.Column(db.String(50), nullable=False)

# Routes
@app.route('/')
def index():
    projects = Project.query.all()
    return render_template('index.html', projects=projects)

@app.route('/project/<int:project_id>')
def view_project(project_id):
    project = Project.query.get_or_404(project_id)
    tasks = Task.query.filter_by(project_id=project_id).all()
    return render_template('project.html', project=project, tasks=tasks)

@app.route('/add', methods=['GET', 'POST'])
def add_project():
    if request.method == 'POST':
        # Add new project
        name = request.form['name']
        location = request.form['location']
        address = request.form['address']
        product = request.form['product']
        project = Project(name=name, location=location, address=address, product=product)
        db.session.add(project)
        db.session.commit()
        return redirect(url_for('index'))
    return render_template('add_project.html')

@app.route('/project/<int:project_id>/add_task', methods=['GET', 'POST'])
def add_task(project_id):
    if request.method == 'POST':
        # Add task to project
        date = request.form['date']
        time = request.form['time']
        hours = request.form['hours']
        details = request.form['details']
        status = request.form['status']
        task = Task(project_id=project_id, date=date, time=time, hours=hours, details=details, status=status)
        db.session.add(task)
        db.session.commit()
        return redirect(url_for('view_project', project_id=project_id))
    return render_template('add_task.html', project_id=project_id)

@app.route('/export/excel/<int:project_id>')
def export_excel(project_id):
    project = Project.query.get_or_404(project_id)
    tasks = Task.query.filter_by(project_id=project_id).all()

    output = BytesIO()
    workbook = xlsxwriter.Workbook(output, {'in_memory': True})
    worksheet = workbook.add_worksheet()

    # Headers
    worksheet.write('A1', 'Date')
    worksheet.write('B1', 'Time')
    worksheet.write('C1', 'Hours')
    worksheet.write('D1', 'Details')
    worksheet.write('E1', 'Status')

    # Data
    row = 1
    for task in tasks:
        worksheet.write(row, 0, task.date)
        worksheet.write(row, 1, task.time)
        worksheet.write(row, 2, task.hours)
        worksheet.write(row, 3, task.details)
        worksheet.write(row, 4, task.status)
        row += 1

    workbook.close()
    output.seek(0)
    return send_file(output, download_name=f'{project.name}_tasks.xlsx', as_attachment=True)

@app.route('/export/pdf/<int:project_id>')
def export_pdf(project_id):
    project = Project.query.get_or_404(project_id)
    tasks = Task.query.filter_by(project_id=project_id).all()

    rendered = render_template('pdf_template.html', project=project, tasks=tasks)
    pdf = pdfkit.from_string(rendered, False)
    response = send_file(BytesIO(pdf), download_name=f'{project.name}_tasks.pdf', as_attachment=True)
    return response

# Edit Project Route
@app.route('/project/<int:project_id>/edit', methods=['GET', 'POST'])
def edit_project(project_id):
    project = Project.query.get_or_404(project_id)
    if request.method == 'POST':
        project.name = request.form['name']
        project.chain = request.form['chain']
        project.location = request.form['location']
        project.address = request.form['address']
        project.product = request.form['product']
        db.session.commit()
        return redirect(url_for('index'))
    return render_template('edit_project.html', project=project)

# Edit Task Route
@app.route('/task/<int:task_id>/edit', methods=['GET', 'POST'])
def edit_task(task_id):
    task = Task.query.get_or_404(task_id)
    if request.method == 'POST':
        task.date = request.form['date']
        task.time = request.form['time']
        task.hours = request.form['hours']
        task.details = request.form['details']
        task.status = request.form['status']
        db.session.commit()
        return redirect(url_for('view_project', project_id=task.project_id))
    return render_template('edit_task.html', task=task)

# Initialize Database
with app.app_context():
    db.create_all()

# Run the app
if __name__ == '__main__':
    app.run(debug=True)
