import { defineStore } from 'pinia'

//用户信息store
export const useUserStore = defineStore('user', {
    persist: true,
    state: () => ({
        userId: '',
        username: '',
        avatar: ''
    }),
    actions: {
        login(userInfo) {
            this.userId = userInfo.userId || ''
            this.username = userInfo.username || ''
            this.avatar = userInfo.avatar || ''
        },
        logout() {
            this.userId = ''
            this.username = ''
            this.avatar = ''
        },
        updateProfile(updates) {
            if (updates.username !== undefined) this.username = updates.username
            if (updates.avatar !== undefined) this.avatar = updates.avatar
        }
    }
})
