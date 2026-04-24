export interface ListLogsOutput {
    id: string;
    pathname: string;
    method: string;
    status_code: string;
}

export interface CreateLogsOutput {
    id: string;
}

export interface GetLogOutput {
    id: string;
    pathname: string;
    method: string;
    status_code: string;
    duration: string;
    started_at: string;
    created_at: string;
}


