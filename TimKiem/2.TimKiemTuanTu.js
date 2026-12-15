/*
Tìm kiếm tuần tự:
+ Ý tưởng: Duyệt qua từng phần tử, kiểm tra xem phần tử đang duyệt có thỏa mãn
mãn hay không, nếu có thì return  về phần tử đó và ngược lại thì thì tiếp tục
duyệt phaanf tử tiếp theo. Nếu không có phần tử nào thỏa manx dk thì trả về null hoặc
không có kết quả.
+ Ví dụ
 LinearSearch(A, K)
 1. n = length(A)
 2. for i=1 to n
 3.     if a[i] == k
 4.         return i
 5. return -1  
 
+ Phân tích:
Tốt nhất: phần tử cần tìm nằm ở đàu danh sách => O(1)
Xấu nhất: phần tử cần tìm nằm ở cuối danh sách => O(N)
Trung bình: phần tử cần tìm nằm ở giữa danh sách => O(log O)
+ Độ phức tạp thuật toán: O(N)
3. Tìm kiếm nhị phân
*/
/* Bài tập 1: Nhập danh sách $n$ số nguyên từ bàn phím, sau nhập số $k$ cần tìm.
Hãy trả về vị trí xuất hiện đầu tiên của $k$.*/
function soNguyen(a, n, k) {
    for (let i = 0; i <= n - 1; i++) {
        if (a[i] === k) {
            return i;
        }

    }
    return -1;
}
console.log(soNguyen([5, 8, 3, 8, 2], 5, 2)); // 0