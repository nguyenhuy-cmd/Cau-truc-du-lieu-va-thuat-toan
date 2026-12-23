/*
2. Sắp xếp chọn (Selection Sort) là một thuật toán sắp xếp đơn giản bằng cách chia mảng 
thành hai phần: phần đã sắp xếp (ở đầu mảng) và phần chưa sắp xếp (ở phần còn lại); 
qua mỗi lượt, tìm phần tử nhỏ nhất (nếu xếp tăng dần) trong phần chưa sắp xếp rồi đổi 
chỗ nó với phần tử đầu tiên của phần chưa sắp xếp đó.
*/
// Ví dụ:
function SelectionSort(a, n) {
    for (let i = 0; i <= n - 1; i++) {
        let min_idx = i;
        for (let j = i + 1; j < n; j++) {
            if (a[j] < a[min_idx]) {
                min_idx = j;
            }

        }
        if (min_idx !== i) {
            [a[i], a[min_idx]] = [a[min_idx], a[i]];
        }
    }
    return a;
}
const test1 = [64, 25, 12, 22, 11];
console.log("Mảng thường:", SelectionSort([...test1], test1.length)); // [11, 12, 22, 25, 64]

const test2 = [10, 8, 6, 4, 2, 0];
console.log("Mảng giảm dần:", SelectionSort([...test2], test2.length)); // [0, 2, 4, 6, 8, 10]

const test3 = [3, -1, 4, -1, 0, 2];
console.log("Số âm & trùng nhau:", SelectionSort([...test3], test3.length)); // [-1, -1, 0, 2, 3, 4]

const test4 = [1, 2, 3, 4, 5];
console.log("Đã sắp xếp sẵn:", SelectionSort([...test4], test4.length)); // [1, 2, 3, 4, 5]

const test5 = [42];
console.log("1 phần tử:", SelectionSort([...test5], test5.length)); // [42]

const test6 = [];
console.log("Mảng rỗng:", SelectionSort([...test6], test6.length)); // []

/*
Phân tích:
    • Tốt nhất: O(n²)
    • Trung bình: O(n²)
    • Xấu nhất: O(n²)
    • Bộ nhớ: O(1)
    • Tính ổn định: Không (Unstable)

Ưu điểm:
    • ✅ Đơn giản
    • ✅ Số lần hoán đổi ít nhất: O(n)
    • ✅ Hiệu suất ổn định
    • ✅ Sắp xếp tại chỗ

Nhược điểm:
    • ❌ Luôn O(n²) kể cả khi mảng đã sắp xếp
    • ❌ Không ổn định
*/