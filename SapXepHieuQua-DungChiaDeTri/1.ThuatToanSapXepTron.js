/*
* Sắp xếp trộn (Merge Sort) là một thuật toán sắp xếp dựa trên chiến lược Chia để trị: 
chia mảng lớn thành các mảng con nhỏ hơn cho tới khi mỗi mảng con chỉ còn 1 phần tử 
(mặc định đã có thứ tự), rồi lần lượt trộn các mảng con đã sắp xếp lại thành mảng lớn 
hoàn chỉnh theo đúng thứ tự.
*/

/*
📈 Phân tích độ phức tạp:

Thời gian:
* Tốt nhất: O(n log n)
* Trung bình: O(n log n)
* Xấu nhất: O(n log n)

Giải thích:
* Có log n mức (levels) trong cây đệ quy
* Mỗi mức cần O(n) thời gian để merge
* Tổng: O(n) × O(log n) = O(n log n)

Bộ nhớ: O(n) - cần mảng tạm để merge

Tính ổn định : Stabe (giữ nguyên thứ tự phần tử bằng nhau)

✅ Ưu điểm:
  • Hiệu suất ổn định: Luôn O(n log n), không phụ thuộc dữ liệu
  • Ổn định (Stable): Giữ nguyên thứ tự phần tử bằng nhau
  • Dự đoán được: Không có worst case bất ngờ
  • Parallelizable: Có thể song song hóa dễ dàng

❌ Nhược điểm:
  • Tốn bộ nhớ: Cần O(n) memory phụ
  • Không in-place: Không sắp xếp tại chỗ
  • Overhead: Chi phí copy dữ liệu qua lại
*/
// Vd:
function MergeSort(a, left, right){
    if(left < right){
        const mid = Math.floor((left + right) / 2);
        MergeSort(a, left, mid);
        MergeSort(a, mid + 1, right);
        Merge(a, left, mid, right)
    }
}


// Hàm trộn quan trọng
function Merge(a, left, mid, right){
    const n1 = mid - left + 1;
    const n2 = right - mid;

    // Tạo mảng trái và phải
    const L = [];
    const R = [];

    for(let i = 0; i < n1; i++){
        L[i] = a[left + i];
    }

    for(let j = 0; j < n2; j++){
        R[j] = a[mid + 1 + j];
    }

    let i = 0;
    let j = 0;
    let k = left;

    while(i< n1 && j < n2){
        if(L[i] <= R[j]){
            a[k] = L[i];
            i++;
        }else{
            a[k] = R[j];
            j++;
        }
        k++;
    }
    while(i < n1){
        a[k] = L[i];
        i++;
        k++;
    }

    while(j < n2){
        a[k] = R[j];
        j++;
        k++;
    }

}
const arr = [12, 11, 13, 5, 6, 7];
MergeSort(arr, 0, arr.length - 1);
console.log(arr); 