let str = 'letaan';
let freq = {};
for(let ch of str){
    freq[ch] = (freq[ch] || 0)+1;
}
console.log(freq);