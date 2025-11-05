export default interface PaginationResponse<T> {
    items: T[];
    totalCount: number;
}