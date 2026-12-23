/*
- Về độ phức tạp thời gian th: ((n - 1) * n) / 2 sẽ nhanh và hiệu quả hơn so với 
(n - 1) + (n - 2) + ... + 1(vòng lặp)
*/

//2.Phân tích tiệm cẫn và big O: phức tạp thời gian chạy tăng lên khi đầu vào tăng. 

/*3. Độ phức tạp không gian: liên quan đến không gian bổ sung mà thuật toán tiêu thụ khi 
kích thước đầu vào tăng
*/

//4.Logarit big O: 
// vd: log 8 = 3 => 2 ^ 3

//5. Mảng: khóa học nhanh về cấu trúc dữ liệu(Arrays: Data Structures Crash Course)
/* Bảng tra cứu độ phức tạp của Array (JS / Mảng động so với Mảng tĩnh)
 Lưu ý: Trong JS và Python, mọi mảng đều là mảng động.
 T = Độ phức tạp thời gian (Time), S = Độ phức tạp không gian (Space)
 1. Truy cập - Access (arr[i]):        T = O(1), S = O(1)
 2. Gán giá trị - Set (arr[i] = val):  T = O(1), S = O(1)
 3. Duyệt / Tìm kiếm - Traverse/Search: T = O(n), S = O(1)
 4. Sao chép - Copy (slice / [...arr]): T = O(n), S = O(n)
 5. Chèn - Insert (Mảng động / JS Array):
    - Ở đầu (unshift):              T = O(n), S = O(1) phụ
    - Ở cuối (push):                T = O(1) trung bình (O(n) tệ nhất khi mở rộng mảng), S = O(1) phụ
    - Ở giữa (splice):              T = O(n), S = O(1) phụ
 6. Xóa - Remove (Mảng động / JS Array):
    - Ở đầu (shift):                T = O(n), S = O(1) phụ
    - Ở cuối (pop):                 T = O(1), S = O(1) phụ
    - Ở giữa (splice):              T = O(n), S = O(1) phụ

- T là thời gian (Time), còn S là không gian (Space)
*/