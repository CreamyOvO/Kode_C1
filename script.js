const form = document.getElementById('student-form');
const studentList = document.getElementById('student-list');

form.addEventListener('submit', function(event) {
    event.preventDefault(); 
    
    const nama = document.getElementById('nama-siswa').value; 
    const jurusan = document.getElementById('jurusan').value;

    if (nama === "" || jurusan === "") {
        alert("Nama dan Jurusan wajib diisi!");
        return;
    }

    const htmlString = `
        <div class="student-card">
            <strong>${nama}</strong> - ${jurusan}
        </div>
    `;

    studentList.innerHTML += htmlString;
    
    form.reset();
});