import { baseRequest } from '@/utils/request'

const request = (url, ...arg) => baseRequest(`/bizapp/biz/procompetitor/`, ...arg)

export default {
    // 获取模型分页
    getpage(data) {
        return request('page', data, 'post')
    },

}
