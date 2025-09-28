import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/propayment/${url}`, ...arg)
const supplierRequest = (url, ...arg) => baseRequest(`/api/bizapp/biz/accountdetail/main?/${url}`, ...arg)





export default {
    add(data) {
        return request('add', data, 'post')
    },
    delete(data) {
        return request('delete', data, 'post')
    },
    edit(data) {
        return request('edit', data, 'post')
    },
    page(data) {
        return request('page', data, 'get')
    },
    supplierAccount(data) {
        return supplierRequest('page', data, 'get')
    },
}
