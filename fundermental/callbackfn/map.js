Array.prototype.my_map = function(cb){
    let output = []
    for(let i = 0; i < this.length; i++){
        let result = cb(this[i])
        output.push(result)
    }
    return output
}

let arr = [1, 2, 3, 4, 5]
let output = arr.my_map((num) => {
    return num 
})

