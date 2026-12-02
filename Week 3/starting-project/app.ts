import _ from 'lodash';
import {z} from 'zod'
import fs from 'node:fs'

const numbers = [1,2,3,4,5]
const chunkedNumbers = _.chunk(numbers, 2);

const dataSchema = z.object({
    username: z.string(),
    id: z.number(),
    values: z.array(z.number())
});

const content = fs.readFileSync('data.json');

const parsedData = dataSchema.parse(content);