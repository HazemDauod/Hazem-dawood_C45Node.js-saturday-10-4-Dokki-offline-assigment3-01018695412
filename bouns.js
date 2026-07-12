        var majorityElement = function(nums) {
     let candidate = null;
     let count = 0;
    
    for  (let num of nums) {
        if (count === 0) {
               candidate = num;
            }
            count += (num === candidate) ? 1 : -1;
     }
    
        return candidate;
}   ;

        var majorityElementHashMap = function(nums) {
   
    const counts = {};
   
    const majority = Math.floor(nums.length / 2);
    
    for (let num of nums) {
        
        counts[num] = (counts[num] || 0) + 1;
        
        if (counts[num] > majority) {
         
            return num
        }}
};

var majorityElementSort = function(nums) {
    nums.sort((a, b) => a - b)
    return nums[Math.floor(nums.length / 2)]
};
console.log(majorityElement([3,2,3]))

console.log(majorityElement([2,2,1,1,2,2]))

console.log(majorityElement([1]))