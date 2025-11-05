export default interface PaginationRequest {
    pageIndex: number; 
    pageSize: number;
    searchString?: string;
}