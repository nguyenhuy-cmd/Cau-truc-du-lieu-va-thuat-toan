/*
Tìm kiếm nhị phân (Binary Search) là thuật toán tìm một giá trị k trong một danh sách/mảng đã 
được sắp xếp (thường là tăng dần hoặc giảm dần) bằng cách chia đôi phạm vi tìm kiếm sau mỗi 
bước so sánh.
*/
// Cách 1: Đệ quy
function BinarySearch(A, left, right, K){
    if(left > right){
        return -1;
    }
    const mid = Math.floor((right + left) / 2);
    if(A[mid]  === K){
        return mid;
    }else if(A[mid] > K){
        return BinarySearch(A, left, mid-1, K)
    }else{
        return BinarySearch(A, mid + 1, right, K)
    }
}
const sortedList1 = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91, 100];

console.log("Tìm 2 (đầu mảng):", BinarySearch(sortedList1, sortedList1.length, 2));   // 0
console.log("Tìm 23 (giữa mảng):", BinarySearch(sortedList1, sortedList1.length, 23)); // 5
console.log("Tìm 100 (cuối mảng):", BinarySearch(sortedList1, sortedList1.length, 100));10// 9
console.log("Tìm 15 (không có):", BinarySearch(sortedList1, sortedList1.length, 15));  // -1
console.log("Mảng rỗng:", BinarySearch([], 0, 10));

// Cách 2: vòng lặp
function BinarySearch(A, n, K){
    let left = 0;
    let right = n - 1;
    while(left <= right){
        const mid = Math.floor((right + left) / 2)
        if(A[mid] === K){
            return mid;
        }else if(A[mid]> K){
            right = mid - 1;
        }else{
            left = mid + 1;
        }
    }
    return -1;
}
const sortedList = [2, 5, 8, 12, 16, 23, 38, 56, 72, 91, 100];

console.log("Tìm 2 (đầu mảng):", BinarySearch(sortedList, sortedList.length, 2));   // 0
console.log("Tìm 23 (giữa mảng):", BinarySearch(sortedList, sortedList.length, 23)); // 5
console.log("Tìm 100 (cuối mảng):", BinarySearch(sortedList, sortedList.length, 100));10// 9
console.log("Tìm 15 (không có):", BinarySearch(sortedList, sortedList.length, 15));  // -1
console.log("Mảng rỗng:", BinarySearch([], 0, 10));

/*
- Phân tích độ phức tạp:
+ Tốt nhất: O(1)-Tìm thấy ở giữa
+ Xấu nhất: O(log n)-phải chia đôi log n lần
+ Trung bình: O(log n)
+ Không gian: O(1)  cho phiên bản lặp lại, O(log n) cho dệ quy

- Ứng dụng thực tế
    1. Tìm kiếm trong từ điển
    2. Hệ thống quản lý thư viện
    3. Tìm kiếm trong cơ sở dữ liệu
    4. Thuật toán sắp xếp nâng cao
    5. Tối ưu hóa và machine learning

- Biến thể của Binary Search
    1. Lower Bound: Tìm vị trí đầu tiên >= k
    2. Upper Bound: Tìm vị trí đầu tiên > k
    3. Binary Search on Answer: Tìm kiếm trên kết quả
    4. Ternary Search: Chia làm 3 phần (cho hàm unimodal)
*/
