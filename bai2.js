/*de bai: viet ham co 2 tham so nguyen duong kiem tra 2 so theo quy luat cua bai toan
 Hai số tạo thành một cặp số thân thiết khi chúng tuân theo quy luật: Số này bằng tổng
tất cả các ước của số kia (trừ chính số đó) và ngược lại.
y tuong:

Tổng ước của a (không tính a) = b
Tổng ước của b (không tính b) = a
Ví dụ:
220: 1 + 2 + 4 + 5 +10 +11 +20 + 44 + 55 + 110 = 284
284: 1 + 2 + 4 + 71 + 142 = 220
 */
// Hàm tính tổng các ước (không tính chính nó)
function tongCacUoc(n) {
    let sum = 0;

    for (let i = 1; i <= n ; i++) {
        if (n % i === 0) {
            sum += i;
        }
    }

    return sum;
}

// Hàm kiểm tra cặp số thân thiết
function kiemTraCapSoThanThiet(a, b) {

    if (a <= 0 || b <= 0) {
        return false;
    }

    return tongCacUoc(a) === b && tongCacUoc(b) === a;
}
//goi ham de kiem tra cap so than thiet
console.log(kiemTraCapSoThanThiet(220, 284)); //  sau khi chay hien ket qua la true
console.log(kiemTraCapSoThanThiet(123, 456)); // sau khi chay hien ket qua la false
