class Sach {
    constructor(ma, ten, nam, so) {
        this.maSach = ma;
        this.tenSach = ten;
        this.namXB = nam;
        this.soQuyen = so;
        this.tinhTrang = so > 0;
    }

    capNhatTinhTrang() {
        this.tinhTrang = this.soQuyen > 0;
    }
}

let dsSach = [];

// ===== HIỂN THỊ =====
function hienThi(ds = dsSach) {
    let tbody = document.getElementById("danhSach");
    tbody.innerHTML = "";

    ds.forEach((sach, index) => {
        tbody.innerHTML += `
            <tr>
                <td>${sach.maSach}</td>
                <td>${sach.tenSach}</td>
                <td>${sach.namXB}</td>
                <td>${sach.soQuyen}</td>
                <td>${sach.tinhTrang ? "Còn" : "Hết"}</td>
                <td>
                    <button onclick="muonSach(${index})">Mượn</button>
                    <button onclick="traSach(${index})">Trả</button>
                    <button onclick="xoaSach(${index})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

// ===== VALIDATE =====
function validate(ma, ten, nam, so) {
    if (!/^[1-5][0-9]{4}$/.test(ma))
        return "Mã sách phải 5 ký tự, ký tự đầu 1-5.";

    if (ten.trim() === "")
        return "Tên sách không được rỗng.";

    if (!/^\d{4}$/.test(nam))
        return "Năm xuất bản phải 4 số.";

    if (so < 0 || isNaN(so))
        return "Số lượng không hợp lệ.";

    return "";
}

// ===== THÊM =====
function themSach() {
    let ma = maSach.value;
    let ten = tenSach.value;
    let nam = namXB.value;
    let so = parseInt(soQuyen.value);

    let loi = validate(ma, ten, nam, so);
    if (loi !== "") {
        error.innerText = loi;
        return;
    }

    dsSach.push(new Sach(ma, ten, nam, so));
    hienThi();
    dongForm();
}

// ===== MƯỢN =====
function muonSach(index) {
    if (dsSach[index].soQuyen > 0) {
        dsSach[index].soQuyen--;
        dsSach[index].capNhatTinhTrang();
        hienThi();
    }
}

// ===== TRẢ =====
function traSach(index) {
    dsSach[index].soQuyen++;
    dsSach[index].capNhatTinhTrang();
    hienThi();
}

// ===== XÓA =====
function xoaSach(index) {
    if (confirm("Bạn có chắc muốn xóa?")) {
        dsSach.splice(index, 1);
        hienThi();
    }
}

// ===== TÌM KIẾM =====
function timKiem() {
    let keyword = searchInput.value.toLowerCase();
    let ketQua = dsSach.filter(s =>
        s.tenSach.toLowerCase().includes(keyword)
    );
    hienThi(ketQua);
}

// ===== FORM =====
function moForm() {
    formModal.style.display = "block";
}

function dongForm() {
    formModal.style.display = "none";
    error.innerText = "";
    maSach.value = "";
    tenSach.value = "";
    namXB.value = "";
    soQuyen.value = "";
}
