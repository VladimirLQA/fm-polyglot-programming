function getInput(): string {
    return `forward 5
down 5
forward 8
up 3
down 8
forward 2`;
}

function parseLine(line: string): [number, number] {
    const [dir, valueStr] = line.split(' ');
    const n = Number(valueStr);
    if (dir === 'forward') return [n, 0];
    if (dir === 'down') return [0, n];
    return [0, -n];
}

const outPut = getInput()
    .split('\n')
    .map(parseLine)
    .reduce(
        (acc, [horizontal, depth]) => {
            acc[0] += horizontal;
            acc[1] += depth;
            return acc;
        },
        [0, 0],
    );

console.log(outPut, outPut[0] * outPut[1]);
