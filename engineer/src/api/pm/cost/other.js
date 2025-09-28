import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/procostother/${url}`, ...arg)
 

export default {
    export(data) {
        return request('export', data, 'get')
    },
    import(data) {
        return request('import', data, 'post')
    },
    edit(data) {
        return request('edit', data, 'post')
    },
    page(data) {
        return request('page', data, 'get')
    },
}
