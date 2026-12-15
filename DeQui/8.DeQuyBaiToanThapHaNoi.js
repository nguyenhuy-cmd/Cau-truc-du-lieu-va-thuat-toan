// Bài toán tháp Hà Nội
function haNoi(n, nguon, trungGian, dich) {
    if (n <= 0) return;
    if (n === 1) {
        console.log(`Chuyển đĩa 1 từ ${nguon} sang ${dich}`);
        return;
    }
    haNoi(n - 1, nguon, trungGian, dich);
    console.log(`Chuyển đĩa ${n} từ ${nguon} sang ${dich}`);
    haNoi(n - 1, trungGian, nguon, dich);
}
haNoi(4, "1", "2", "3", "4");
