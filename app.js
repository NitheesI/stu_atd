function submitForm(event) {
    event.preventDefault();

    const name = document.getElementById('name').value;
    const roll = document.getElementById('roll').value;
    const course = document.getElementById('course').value;
    const attendance = document.querySelector('input[name="attendance"]:checked')?.value || 'Not selected';

    const data = {
        name,
        roll,
        course,
        attendance
    };

    const getElementById = document.getElementById('result');
    getElementById.innerHTML = `
        <p id="name-result">Name: ${data.name}</p>
        <p id="roll-result">Roll Number: ${data.roll}</p>
        <p id="course-result">Course: ${data.course}</p>
        <p id="attendance-result">Attendance: ${data.attendance}</p>
        <style>
            #result {
                background-color: #004a86;
                color: white;
                padding: 10px;
                border-radius: 5px;
                margin-top: 100px;
                margin-left: 500px;
                margin-right: 500px;
            }
            p{
                display: flex;
                justify-content: center;
                align-items: center;
                font-size: 20px;
            }
        </style>
    `;
}