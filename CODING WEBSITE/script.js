const API_URL// Gantilah URL ini dengan link Google Sheets API Anda (via Apps Script atau Sheety)
const API_URL = "https://v1.nocodeapi.com/user/google_sheets/XXXXX"; 

async function fetchFinanceData() {
    try {
        // Simulasi Data jika API belum siap
        const mockData = [
            { tanggal: '10/03/26', ket: 'Iuran Wajib Mar', kat: 'Iuran', jumlah: 500000, tipe: 'masuk', bukti: '#' },
            { tanggal: '12/03/26', ket: 'Beli Konsumsi Rapat', kat: 'Proker', jumlah: 150000, tipe: 'keluar', bukti: '#' }
        ];

        renderTable(mockData);
        updateStats(mockData);

    } catch (error) {
        console.error("Gagal mengambil data:", error);
    }
}

function renderTable(data) {
    const tableBody = document.getElementById('finance-body');
    tableBody.innerHTML = data.map(item => `
        <tr class="hover:bg-gray-50 transition">
            <td class="px-6 py-4 text-sm">${item.tanggal}</td>
            <td class="px-6 py-4 font-medium">${item.ket}</td>
            <td class="px-6 py-4"><span class="px-2 py-1 bg-gray-200 rounded text-xs">${item.kat}</span></td>
            <td class="px-6 py-4 text-right font-bold ${item.tipe === 'masuk' ? 'text-green-600' : 'text-red-600'}">
                ${item.tipe === 'masuk' ? '+' : '-'} Rp ${item.jumlah.toLocaleString('id-ID')}
            </td>
            <td class="px-6 py-4 text-center">
                <a href="${item.bukti}" class="text-blue-500 hover:text-blue-700"><i class="fas fa-file-invoice-dollar"></i></a>
            </td>
        </tr>
    `).join('');
}

function updateStats(data) {
    const masuk = data.filter(d => d.tipe === 'masuk').reduce((acc, d) => acc + d.jumlah, 0);
    const keluar = data.filter(d => d.tipe === 'keluar').reduce((acc, d) => acc + d.jumlah, 0);
    
    document.getElementById('total-masuk').innerText = `Rp ${masuk.toLocaleString('id-ID')}`;
    document.getElementById('total-keluar').innerText = `Rp ${keluar.toLocaleString('id-ID')}`;
    document.getElementById('total-saldo').innerText = `Rp ${(masuk - keluar).toLocaleString('id-ID')}`;
}

fetchFinanceData();