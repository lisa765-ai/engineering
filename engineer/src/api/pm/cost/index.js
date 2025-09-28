import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/api/bizapp/biz/costbudget/${url}`, ...arg)
const detailRequest = (url, ...arg) => baseRequest(`/api/bizapp/biz/costbudgetdetail/${url}`, ...arg)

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
    detail(data) {
        return detailRequest('page', data, 'get')
    },
}
