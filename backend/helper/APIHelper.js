class APIHelper {
    constructor(query, queryStr) {
        this.query = query;//MonogoDB query
        this.queryStr = queryStr;//Query String frorm URL? after ?mark url ?keyword="samsung"&&keyword2="samsung"
    }
    search() {
        const keyword = this.queryStr?.keyword
            ? {
                name: {
                    $regex: this.queryStr.keyword,
                    $options: "i" // ✅ correct
                }
            }
            : {};

        console.log(keyword);
        this.query = this.query.find({ ...keyword });

        return this;
    }
    //http://localhost:6663/api/v1/products?keyword=Office Chair&category=Books&keyword=google&page=1&limit=5


    filter() {
        const queryCopy = { ...this.queryStr };

        const removeFields = ["keyword", "page", "limit"]; //http://localhost:6663/api/v1/products?keyword=i&category=Electronics&page=1&limit=5
        removeFields.forEach((key) => delete queryCopy[key]);

        console.log(queryCopy);

        this.query = this.query.find(queryCopy);

        return this;
    }
    pagination(resultPerPage) {
        const currentPage = Number(this.queryStr.page) || 1;
        const skip = resultPerPage * (currentPage - 1);
        this.query = this.query.limit(resultPerPage).skip(skip);
        return this;

    }

}
export default APIHelper;