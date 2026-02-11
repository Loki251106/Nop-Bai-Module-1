/*bai 1 hien thi ra trung binh cong cac so le ow vi tri chan
y tuong:
-cho nguoi dung nhap vao so phan tu cua mang va kiem tra dieu kien
-hien thi ra mang vua nhap
-neeu so le ow vi tri chan thi tinh trung binh cong cua cac so do
-neu khong co so nao le thi khoong in ra

*/

let n = parseInt(prompt("Nhập số lượng phần tử bieeets (0<n≤50):"));


if (isNaN(n) || n <= 0 || n > 50) {
    console.log("bạn hãy nhập lại vì 0<n<=50");
} else {

    let arr = [];


    for (let i = 0; i < n; i++) {
        let value = parseInt(prompt("Nhập phần tử thứ " + i + ":"));
        arr.push(value);
    }


    console.log("Mảng vừa nhập:", arr);

    let sum = 0;
    let count = 0;


    for (let i = 0; i < n; i += 2) {
        if (arr[i] % 2 !== 0) {
            sum += arr[i];
            count++;
        }
    }

    if (count > 0) {
        console.log("Trung binh cong =", sum / count);
    } else {
        console.log("Không có số lẻ ở vị trí chẵn.");
    }
}

