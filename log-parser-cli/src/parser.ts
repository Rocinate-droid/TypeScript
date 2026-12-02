import fs from 'fs';
import { ErrorLogSchema, ErrorLog } from './schema';

export async function parseLogs2(filename:string) {
    try {

        const content = await fs.promises.readFile(
            `./data/${filename}`,
            "utf-8"
        );

        const validLogs: ErrorLog[] = [];

        const lines = content.split(/\r?\n/);
        let currentLine = '';
        const arr = [];

        const logStartRegex = /^\[?\d{4}-\d{2}-\d{2}T/;

        for (const line of lines) {
            if (logStartRegex.test(line)) {
                if (currentLine) arr.push(currentLine);
                currentLine = line;
            } else {
                currentLine += '\n' + line;
            }
        }

        if (currentLine) arr.push(currentLine);


        arr.forEach((line) => {
            let timestamp: string;
            let level: string;
            let correlationId: string | undefined;
            let message: string;

            let match = line.match(
                /(.*?)\s+\[(.*?)\]\s+(.*?)\s+([\s\S]*)/
            );

            if (match) {
                [, timestamp, level, correlationId, message] = match;
            } else {
                match = line.match(
                    /\[(.*?)\]\s+(\w+):\s+([\s\S]*)/
                );

                if (!match) return;

                [, timestamp, level, message] = match;
            }

            const result = ErrorLogSchema.safeParse({
                timestamp,
                level,
                correlationId,
                message,
            });

            if (result.success) {
                validLogs.push(result.data);
            } else {
                console.error(result.error);
            }
        });
        return validLogs;
    }
    catch (error) {
        console.error(error);
        return [];
    }
}

export async function main(filename:string) {
    console.log(await parseLogs2(filename))
}


