/*
1. Sắp xếp nổi bọt (Bubble Sort - sắp xếp tự nhiên) là một thuật toán sắp xếp đơn giản bằng cách lặp đi lặp lại
việc duyệt qua mảng, so sánh từng cặp phần tử liền kề và đổi chỗ chúng nếu đứng sai thứ 
tự (ví dụ khi sắp xếp tăng dần mà phần tử trước lớn hơn phần tử sau).
*/
// Ví dụ:
function BubbleSort(a, n){
    for(let i = 0; i<= n - 1; i++){
        for(let j = 0; j < n - 1 - i; j++){
            if(a[j] > a[j + 1]){
                [a[j], a[j + 1]] = [a[j + 1], a[j]];
            }
        }
    }
    return a
}
const sortedList = [5, 2, 7, 8, 4, 10, 1];
console.log(BubbleSort(sortedList, sortedList.length));

// Ví dụ cải tiến:
function BubbleSort(a, n){
    for(let i = 0; i <= n-1; i++){
        let swap = false;
        for(let j = 0; j < n - 1 - i; j ++){
            if(a[j] > a[j + 1]){
               [a[j], a[j + 1]] = [a[j + 1], a[j]];
               swap = true; 
            }
        }
        if(swap === false){
            break;// mảng đã sắp xếp
        }
    }
    return a
}
const arr = [5, 2, 7, 8, 4, 10, 1];
console.log(BubbleSort([...arr], arr.length));
/*
Phân tích:
    • Tốt nhất: O(n) - mảng đã sắp xếp (với tối ưu)
    • Trung bình: O(n²)
    • Xấu nhất: O(n²) - mảng sắp xếp ngược
    • Bộ nhớ: O(1)
    • Tính ổn định: Có (Stable)

Ưu điểm:

    • ✅ Đơn giản, dễ hiểu và cài đặt
    • ✅ Ổn định (stable)
    • ✅ Phát hiện được mảng đã sắp xếp
    • ✅ Sắp xếp tại chỗ (in-place)

Nhược điểm:

    • ❌ Hiệu suất kém với dữ liệu lớn
    • ❌ Nhiều phép so sánh và hoán đổi    
*/
