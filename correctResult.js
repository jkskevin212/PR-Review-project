
const history = [];

function correctResult(result, newValue, history) {

    const previousValue = result.value;
    result.value = newValue;

    history.push({previousValue, newValue});
}

const result = { id: 42, value: 12 };
correctResult(result, 13, history);
console.log(history);


