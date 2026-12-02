import { log } from "node:console";
import { parseLogs2 } from "./parser";
import fs from 'fs';
import { ErrorLog } from './schema';


export async function main(filename:string) {
    const logs = await parseLogs2(filename);
    let errorLogs: ErrorLog[] = []
    logs.forEach(element => {
        if(element.level === 'ERR' || element.level === 'ERROR'){
            errorLogs.push(element);
        }
    });
    await fs.promises.writeFile(
        "logs.json",
        JSON.stringify(errorLogs, null, 2)
    );
    return errorLogs
}

main('sample.log');


