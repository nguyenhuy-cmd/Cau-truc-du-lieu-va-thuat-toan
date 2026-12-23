/*
Chia để trị là: thay vì giải quyết toàn bộ bài toán lớn một lúc, ta chia nó thành nhiều 
bài toán con nhỏ hơn, giải quyết từng bài toán con, rồi kết hợp các kết quả lại(thuật toán 
này sẽ giúp chúng ta nhanh hơn rất nhiều so với cách tự nhiên)
*/

/*
Ý tưởng Chia để trị:

1. CHIA: Chia mảng thành 2 nửa bằng nhau
2. TRỊ: Sắp xếp đệ quy từng nửa
3. KẾT HỢP: Trộn 2 mảng con đã sắp xếp thành mảng hoàn chỉnh
*/

// Ví dụ:
// Tìm số lớn nhất
function findMaxMin(arr, left, right){
    if(left === right){
        return {max: arr[left],min: arr[left]};
    }
    const mid = Math.floor((left + right) / 2);
    const maxMinLeft = findMaxMin(arr, left, mid);
    const maxMinRight = findMaxMin(arr, mid + 1, right)

    const max = Math.max(maxMinLeft.max, maxMinRight.max)
    const min = Math.min(maxMinLeft.min, maxMinRight.min)

    return {max, min};
}
const test1 = [5, 2, 9, 1, 7];
console.log("Mảng thường:", findMaxMin(test1, 0, test1.length - 1)); // { max: 9, min: 1 }

const test2 = [-10, -3, -25, -1];
console.log("Mảng số âm:", findMaxMin(test2, 0, test2.length - 1)); // { max: -1, min: -25 }

const test3 = [42, 42, 42];
console.log("Các số bằng nhau:", findMaxMin(test3, 0, test3.length - 1)); // { max: 42, min: 42 }

const test4 = [100];
console.log("1 phần tử:", findMaxMin(test4, 0, test4.length - 1)); // { max: 100, min: 100 }