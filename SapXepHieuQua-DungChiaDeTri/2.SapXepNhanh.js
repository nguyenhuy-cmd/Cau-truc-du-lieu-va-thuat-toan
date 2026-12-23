/*
Sắp xếp nhanh (Quick Sort) là một thuật toán sắp xếp cũng dựa trên tư 
tưởng Chia để trị, nhưng thay vì chia đôi mảng một cách cố định rồi mới 
trộn như Merge Sort, nó chọn một phần tử làm chốt (pivot) và phân hoạch 
(partition) mảng sao cho các phần tử nhỏ hơn chốt nằm về một phía, lớn 
hơn chốt nằm về phía còn lại, rồi gọi đệ quy sắp xếp tiếp hai vùng con đó.
*/
/*
Ý tưởng Chia để trị:

1. CHỌN PIVOT: Chọn 1 phần tử làm "trục" (pivot)
2. PHÂN HOẠCH: Chia mảng thành 2 phần:
   - Trái: các phần tử ≤ pivot
   - Phải: các phần tử > pivot
3. ĐỆ QUY: Sắp xếp đệ quy 2 phần
*/
/*
🎯 Tại sao gọi là "Quick" Sort?

Trong trường hợp trung bình, Quick Sort nhanh hơn hầu hết các thuật toán sắp xếp khác vì:

* Có ít phép gán và di chuyển dữ liệu
* Cache-friendly (thân thiện với bộ nhớ đệm)
* Hằng số ẩn (hidden constant) nhỏ
*/
// Vd:
function QuickSoft(a, low, high) {
    if (low < high) {
        const pi = Partition(a, low, high);
        QuickSoft(a, low, pi - 1);
        QuickSoft(a, pi + 1, high);
    }
}

// Hàm phân hoạch(cốt lỗi)
function Partition(a, low, high) {
    const pivot = a[high];
    let i = low - 1;
    for (let j = low; j < high; j++) {
        if (a[j] <= pivot) {
            i++;
            [a[i], a[j]] = [a[j], a[i]]
        }
    }
    [a[i + 1], a[high]] = [a[high], a[i + 1]];
    return i + 1;
} 
const a1 = [10, 7, 8, 9, 1, 5];
QuickSoft(a1, 0, a1.length - 1);
console.log("Mảng ngẫu nhiên:", a1);

const a2 = [1, 2, 3, 4, 5];
QuickSoft(a2, 0, a2.length - 1);
console.log("Mảng tăng dần:", a2);

const a3 = [9, 7, 5, 3, 1];
QuickSoft(a3, 0, a3.length - 1);
console.log("Mảng giảm dần:", a3);

const a4 = [4, 2, 4, 1, 2, 4];
QuickSoft(a4, 0, a4.length - 1);
console.log("Mảng trùng nhau:", a4);

const a5 = [6, 6, 6, 6];
QuickSoft(a5, 0, a5.length - 1);
console.log("Toàn số giống nhau:", a5);

const a6 = [-3, 12, 0, -8, 5, -3];
QuickSoft(a6, 0, a6.length - 1);
console.log("Có số âm và 0:", a6);

const a7 = [42];
QuickSoft(a7, 0, a7.length - 1);
console.log("Mảng 1 phần tử:", a7);

const a8 = [];
QuickSoft(a8, 0, a8.length - 1);
console.log("Mảng rỗng:", a8);
/*
🎲 Chiến lược chọn Pivot:

1. Pivot = phần tử cuối (như ví dụ trên)
   - ✅ Đơn giản cài đặt
   - ❌ Worst case với mảng đã sắp xếp

2. Pivot = phần tử đầu
   - ✅ Đơn giản
   - ❌ Worst case với mảng đã sắp xếp (ngược lại)

3. Pivot = phần tử giữa
   - ✅ Tránh được một số worst case
   - ❌ Vẫn có thể gặp worst case

4. Pivot = Median-of-Three (khuyến khích)
   median_of_three = median(A[low], A[mid], A[high])
   - ✅ Giảm xác suất worst case
   - ✅ Hiệu suất ổn định hơn

5. Pivot = Random
   - ✅ Worst case xảy ra với xác suất rất thấp
   - ❌ Cần random number generator
*/

/*
📈 Phân tích độ phức tạp:

Thời gian:

* Tốt nhất: O(n log n) - pivot luôn chia đôi mảng
* Trung bình: O(n log n) - pivot chia mảng không quá lệch
* Xấu nhất: O(n²) - pivot luôn là min hoặc max
*/

/*
Trường hợp xấu: 
• Mảng đã sắp xếp + pivot = phần tử cuối
• Mảng sắp xếp ngược + pivot = phần tử cuối
• Tất cả phần tử đều bằng nhau

Bộ nhớ: O(log n) - cho stack đệ quy(trung bình)

Tính ổn định: không ổn định 
*/

/*
✅ Ưu điểm:

  • ⚡ Rất nhanh trong thực tế: Hằng số ẩn nhỏ
  • 🏠 In-place: Sắp xếp tại chỗ, tiết kiệm bộ nhớ
  • 📱 Cache-friendly: Truy cập bộ nhớ hiệu quả
  • 🎯 Flexible: Nhiều cách tối ưu pivot

❌ Nhược điểm:

  • 📉 Worst case O(n²): Có thể chậm với dữ liệu đặc biệt
  • ⚖️ Không ổn định: Thay đổi thứ tự phần tử bằng nhau
  • 🎲 Hiệu suất phụ thuộc pivot: Chọn pivot kém → hiệu suất kém
*/



