import {z} from "zod";

export const ErrorLogSchema = z.object({
    "timestamp": z.string(),
    "level": z.enum(["WARN", "ERROR", "DEBUG", "INFO", "INF", "DBG", "ERR"]),
    "correlationId": z.string().optional(),
    "message": z.string()
})


export type ErrorLog = z.infer<typeof ErrorLogSchema>;