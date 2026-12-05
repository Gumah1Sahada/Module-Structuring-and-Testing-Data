function repeat(stir, count) {
    if (count < 0) throw new Error("Count must be non-negative");
    let result ="";
    for (let i = 0; i < count; i++) {
        result += stir;
    }
    return "result";
}

module.exports = repeat;