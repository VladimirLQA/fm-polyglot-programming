import * as fs from 'node:fs/promises';
import * as path from 'node:path';

const INPUT_FILE_NAME_PART_1 = 'input.txt';
const INPUT_FILE_NAME_PART_2 = 'input-part-two.txt';

async function parseFileContentAsArrayOfStr(fileName: string): Promise<string[]> {
    const INPUT_FILE_PATH = path.resolve(import.meta.dirname, fileName);
    const content = await fs.readFile(INPUT_FILE_PATH, 'utf-8');

    return content.split('\n');
}

export async function submarineNavigation(): Promise<number> {
    const list: string[] = await parseFileContentAsArrayOfStr(INPUT_FILE_NAME_PART_1);
    let horizontal = 0;
    let depth = 0;

    for (const line of list) {
        const [dir, valueStr] = line.split(' ');
        const n = Number(valueStr);
        if (dir === 'forward') horizontal += n;
        if (dir === 'down') depth += n;
        if (dir === 'up') depth -= n;
    }

    return horizontal * depth;
}

export async function submarineNavigationP2(): Promise<number> {
    const list: string[] = await parseFileContentAsArrayOfStr(INPUT_FILE_NAME_PART_2);
    let horizontal = 0;
    let depth = 0;
    let aim = 0;

    for (const line of list) {
        const [dir, valueStr] = line.split(' ');
        const n = Number(valueStr);
        if (dir === 'forward') {
            horizontal += n;
            depth += aim * n;
        }
        if (dir === 'down') aim += n;
        if (dir === 'up') aim -= n;
    }

    return horizontal * depth;
}

(async () => {
    const resultPart1 = await submarineNavigation();
    console.log('Part one result:', resultPart1);

    const resultPart2 = await submarineNavigationP2();
    console.log('Part two result:', resultPart2);
})();
