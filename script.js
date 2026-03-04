// 1. DỮ LIỆU GIẢ LẬP (MOCK DATA)
const mockJoinedData = [
    {
        "Tên Thiết Bị": "Core-Rtr-01",
        "Loại": "Router",
        "Vị trí": "Tủ Rack 01 - Tầng 3",
        "Cổng": "Gi0/0/1",
        "Địa chỉ IP": "192.168.10.1",
        "Người sử dụng": "Nguyễn Văn Admin",
        "Trạng thái": "Up"
    },
    {
        "Tên Thiết Bị": "Access-Sw-02",
        "Loại": "Switch",
        "Vị trí": "Phòng Kế Toán - Tầng 2",
        "Cổng": "Fa0/24",
        "Địa chỉ IP": "10.0.2.254",
        "Người sử dụng": null, 
        "Trạng thái": "Up"
    },
    {
        "Tên Thiết Bị": "Dev-PC-05",
        "Loại": "PC",
        "Vị trí": "Phòng IT - Tầng 2",
        "Cổng": "eth0",
        "Địa chỉ IP": "10.0.10.15",
        "Người sử dụng": "Trần Thị Dev",
        "Trạng thái": "Down"
    },
    {
        "Tên Thiết Bị": "Wifi-AP-01",
        "Loại": "Access Point",
        "Vị trí": "Hành lang Tầng 1",
        "Cổng": "wlan0",
        "Địa chỉ IP": "192.168.20.5",
        "Người sử dụng": null,
        "Trạng thái": "Up"
    }
];

// 2. KHAI BÁO CÁC PHẦN TỬ DOM
const executeBtn = document.getElementById('executeBtn');
const resetBtn = document.getElementById('resetBtn');
const sqlInput = document.getElementById('sqlInput');
const resultHead = document.getElementById('resultHead');
const resultBody = document.getElementById('resultBody');
const loadingDiv = document.getElementById('loading');
const tableContainer = document.getElementById('tableContainer');

// 3. XỬ LÝ SỰ KIỆN NÚT "THỰC THI"
executeBtn.addEventListener('click', function() {
    const query = sqlInput.value.trim();
    
    // Nếu để trống
    if (!query) { 
        resultHead.innerHTML = '';
        resultBody.innerHTML = `
            <tr>
                <td style="text-align: center; color: #d32f2f; padding: 20px; font-weight: bold;">
                    ⚠️ Vui lòng nhập câu lệnh SQL trước khi thực thi!
                </td>
            </tr>
        `;
        return; 
    }

    const upperQuery = query.toUpperCase();
    
    // NẾU PHÁT HIỆN LỆNH KHÁC SELECT (DROP, DELETE, UPDATE, INSERT, ALTER...)
    if (upperQuery.includes('DROP') || upperQuery.includes('DELETE') || upperQuery.includes('UPDATE') || upperQuery.includes('INSERT') || upperQuery.includes('ALTER')) {
        // Xóa tiêu đề cột (nếu có)
        resultHead.innerHTML = '';
        // In lỗi ra khung kết quả
        resultBody.innerHTML = `
            <tr>
                <td style="text-align: center; color: #d32f2f; padding: 20px; font-weight: bold; background-color: #fee2e2;">
                    ❌ LỖI: Câu lệnh không phù hợp! Hệ thống chỉ hỗ trợ truy vấn bằng lệnh SELECT.
                </td>
            </tr>
        `;
        return; // Dừng việc thực thi lại
    }

    // NẾU LÀ LỆNH SELECT HỢP LỆ -> Chạy hiệu ứng loading và hiển thị dữ liệu
    executeBtn.disabled = true;
    tableContainer.style.display = 'none';
    loadingDiv.style.display = 'block';

    // Giả lập độ trễ kết nối Backend (800ms)
    setTimeout(() => {
        buildDynamicTable(mockJoinedData);
        
        loadingDiv.style.display = 'none';
        tableContainer.style.display = 'block';
        executeBtn.disabled = false;
    }, 800);
});
// 4. XỬ LÝ SỰ KIỆN NÚT "LÀM MỚI"
resetBtn.addEventListener('click', function() {
    sqlInput.value = ''; // Xóa trắng ô nhập SQL
    resultHead.innerHTML = '';
    resultBody.innerHTML = `
        <tr>
            <td style="text-align: center; color: #888; padding: 20px;">
                Chưa có dữ liệu. Hãy nhập lệnh SQL và nhấn Thực thi.
            </td>
        </tr>
    `;
    sqlInput.focus(); // Tự động đưa con trỏ chuột về lại ô nhập
});

// 5. HÀM VẼ BẢNG ĐỘNG TỪ JSON
function buildDynamicTable(data) {
    resultHead.innerHTML = '';
    resultBody.innerHTML = '';

    if (!data || data.length === 0) {
        resultBody.innerHTML = '<tr><td style="text-align:center;">Không tìm thấy bản ghi nào.</td></tr>';
        return;
    }

    const columns = Object.keys(data[0]);

    // Tạo thead
    const trHead = document.createElement('tr');
    columns.forEach(col => {
        const th = document.createElement('th');
        th.textContent = col; 
        trHead.appendChild(th);
    });
    resultHead.appendChild(trHead);

    // Tạo tbody
    data.forEach(row => {
        const tr = document.createElement('tr');
        columns.forEach(col => {
            const td = document.createElement('td');
            let cellValue = row[col];
            
            if (cellValue === null || cellValue === undefined) {
                cellValue = '<span style="color: #999; font-style: italic;">N/A</span>';
            }
            
            td.innerHTML = cellValue;
            
            if (col.toLowerCase().includes('trạng thái') || col.toLowerCase().includes('status')) {
                if(cellValue === 'Up') td.classList.add('status-up');
                if(cellValue === 'Down') td.classList.add('status-down');
            }

            tr.appendChild(td);
        });
        resultBody.appendChild(tr);
    });
}