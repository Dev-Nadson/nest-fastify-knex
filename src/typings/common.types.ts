export interface PaginatedOutput<T> {
    page: number
    limit: number
    offset: number
    data: T
}