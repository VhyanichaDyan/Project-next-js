const API_url = "http://localhost:3000/api/mahasiswa";

document.addEventListener("DOMContentLoaded", bacaData);

async function bacaData() {
  try {
    const respon = await fetch(API_url);
    const data = await respon.json();
    const tbody = document.getElementById("tabelBody");
    tbody.innerHTML = ''

    data.forEach((mhs) => {
      const row = `
            <tr>
                <td>${mhs.id}</td>
                <td>${mhs.nama}</td>
                <td>${mhs.nim}</td>
                <td>${mhs.fakultas}</td>

                <td>
                <button class= "btn btn-sm btn-warning" type="Button" onClick="editData(${mhs.id}, '${mhs.nama}', '${mhs.nim}', '${mhs.fakultas}')">Edit</button>
                <button class= "btn btn-sm btn-danger" type="Button" onClick="deleteData(${mhs.id}, '${mhs.nama}', '${mhs.nim}', '${mhs.fakultas}')">Hapus</button>
                </td>
            </tr>
            `;
      tbody.innerHTML += row
    })
  }catch(error) {
    console.error('Error:', error)
    alert("gagal mngambil data,pastikan node js berjalan")
  }
}

//buat alert yeah
document.getElementById('formMahasiswa').addEventListener('submit', async function (e) {
  e.preventDefault()

  const id = document.getElementById('id').value //const akan berisi data yg diambil dr form dgn identitas id
  const nama = document.getElementById('nama').value
  const nim = document.getElementById('nim').value
  const fakultas = document.getElementById('fakultas').value

  let url = API_url
  let metode = 'POST'

  if (id) {
    url = `${API_url}/${id}`
    metode = 'PUT'
  }

  try {
    const respon = await fetch(url, {
      method: metode,
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ nama, nim, fakultas })
    })
    //berhasil msukin data ada respon
    const results = await respon.json()
    alert(results.message || 'Operasi berhasil')
    document.getElementById('formMahasiswa').reset()
    document.getElementById('id').value = ''
    bacaData()
  } catch (error) {
    console.error('Error:', error)
    alert('Terjadi error!')
  }
})

//edit
window.editData = function (id, nama, nim, fakultas) {
  document.getElementById('id').value = id
  document.getElementById('nama').value = nama
  document.getElementById('nim').value = nim
  document.getElementById('fakultas').value = fakultas
  window.scrollTo(0, 0)
}

//delete
window.deleteData = async function (id) {
  if (confirm("Yakin ingin menghapus?")) {
    try {
      const respon = await fetch(`${API_url}/${id}`, {
        method: 'DELETE'
      });
      const result = await respon.json()
      alert(result.message)
      bacaData()
    } catch (error) {
      console.error("Error:", error)
      alert("Gagal menghapus Data")
    }
  }
}
